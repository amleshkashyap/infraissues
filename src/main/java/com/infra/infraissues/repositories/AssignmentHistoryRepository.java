package com.infra.infraissues.repositories;

import com.infra.infraissues.models.AssignmentHistory;
import org.springframework.data.repository.CrudRepository;

public interface AssignmentHistoryRepository extends CrudRepository<AssignmentHistory, Long> {
}
