package com.infra.infraissues.repositories;

import com.infra.infraissues.models.IssueStatus;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IssueStatusRepository extends CrudRepository<IssueStatus, Long> {
}
