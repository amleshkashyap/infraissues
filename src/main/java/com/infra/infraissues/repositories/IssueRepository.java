package com.infra.infraissues.repositories;

import com.infra.infraissues.controllers.dto.SortedIssuesDTO;
import com.infra.infraissues.models.Issue;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface IssueRepository extends CrudRepository<Issue, Long> {
    @Query(
            value = """
            SELECT
              t.issue_id as id,
              t.device_id as device_id,
              dev.name as device_name,
              t.created_by as created_by,
              us.first_name as first_name,
              us.last_name as last_name,
              t.heading as heading,
              t.details as details,
              t.created_on as created_on,
              t.last_updated_on as last_updated_on,
              t.status as status,
              p.count as count,
              cat.name as category_name
            FROM priorities p
            INNER JOIN
              (WITH RankedIssues AS (
                  SELECT
                      issue_id,
                      status,
                      created_at,
                      ROW_NUMBER() OVER (PARTITION BY issue_id ORDER BY created_at DESC) as rn
                  FROM issue_statuses
                  WHERE status != 'CLOSED'
              )
              SELECT
                  i.id as issue_id,
                  i.device_id,
                  ri.status,
                  ri.created_at as last_updated_on,
                  i.created_at as created_on,
                  i.heading,
                  i.created_by,
                  i.details
              FROM issues i
              JOIN RankedIssues ri ON i.id = ri.issue_id
              WHERE ri.rn = 1
              )
            AS t
            ON t.device_id = p.device_id
            INNER JOIN users us on t.created_by = us.id
            INNER JOIN devices dev on t.device_id = dev.id
            INNER JOIN categories cat on dev.category_id = cat.id
            WHERE t.device_id IN (
              SELECT d.id
              FROM devices d
              INNER JOIN buildings b
              ON b.id = d.building_id
              WHERE b.account_id = :accountId
            )
            ORDER BY p.count desc, t.created_on desc;
            """,
            nativeQuery = true
    )
    public List<SortedIssuesDTO> getSortedIssues(@Param("accountId") Integer accountId);

    @Query(
            value = """
            SELECT COUNT(*)
            FROM buildings b
            INNER JOIN
              (
                SELECT d.building_id as jid
                FROM issues i
                INNER JOIN devices d
                ON d.id = i.device_id
                WHERE i.id = :id
              ) as j
            ON j.jid = b.id
            AND b.account_id = :accountId;
            """,
            nativeQuery = true
    )
    public int checkIfIssueInAccount(@Param("id") Long id, @Param("accountId") Integer accountId);

    @Query(
            value = """
                SELECT *
                FROM issues iss
                INNER JOIN (
                   SELECT
                      issue_id,
                      status,
                      created_at,
                      ROW_NUMBER() OVER (PARTITION BY issue_id ORDER BY created_at DESC) as rn
                  FROM issue_statuses is1
                  WHERE is1.status != 'CLOSED'
              ) as ist
              ON iss.id = ist.issue_id
              WHERE iss.created_by = :createdBy
              AND ist.rn = 1
            """,
            nativeQuery = true
    )
    public List<Issue> getUserIssues(@Param("createdBy") Long createdBy, Pageable pageable);
}
