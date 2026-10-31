package com.infra.infraissues.repositories;

import com.infra.infraissues.controllers.dto.SortedIssuesDTO;
import com.infra.infraissues.models.Issue;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IssueRepository extends CrudRepository<Issue, Long> {
    @Query(
            value = """
            SELECT
              p.count as count,
              t.device_id as device_id,
              t.status as status,
              t.heading as heading,
              t.issue_id as id,
              t.created_on as created_on,
              t.last_updated_on as last_updated_on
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
                  i.heading
              FROM issues i
              JOIN RankedIssues ri ON i.id = ri.issue_id
              WHERE ri.rn = 1
              )
            AS t
            ON t.device_id = p.id
            ORDER BY p.count desc, t.created_on desc;
            """,
            nativeQuery = true
    )
    public List<SortedIssuesDTO> getSortedIssues();
}
