package com.infra.infraissues.repositories;

import com.infra.infraissues.models.Floor;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FloorRepository extends CrudRepository<Floor, Integer> {
}
