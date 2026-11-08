package com.infra.infraissues.repositories;

import com.infra.infraissues.models.Category;
import com.infra.infraissues.models.Device;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends CrudRepository<Category, Integer> {
    public Optional<Category> findByIdAndAccountId(@Param("id") Integer id, @Param("accountId") Integer accountId);
    public boolean existsByIdAndAccountId(@Param("id") Integer id, @Param("accountId") Integer accountId);
    public Category getReferenceById(Integer id);
    public List<Category> findAllByAccountId(@Param("accountId") Integer accountId, Pageable pageable);
}
