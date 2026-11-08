package com.infra.infraissues.repositories;

import com.infra.infraissues.models.Building;
import com.infra.infraissues.models.Category;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.security.core.parameters.P;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BuildingRepository extends CrudRepository<Building, Integer> {
    public List<Building> findAllByAccountId(@Param("accountId") Integer accountId, Pageable pageable);
    public Optional<Building> findByIdAndAccountId(@Param("id") Integer id, @Param("accountId") Integer accountId);
    public boolean existsByIdAndAccountId(@Param("id") Integer id, @Param("accountId") Integer accountId);
    public Building getReferenceById(Integer id);

}