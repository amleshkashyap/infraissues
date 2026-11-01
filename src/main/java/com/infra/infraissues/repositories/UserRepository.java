package com.infra.infraissues.repositories;

import com.infra.infraissues.models.Building;
import com.infra.infraissues.models.User;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends CrudRepository<User, Integer> {
    Optional<User> findOneWithRolesByEmailIgnoreCase(String email);
    public List<User> findAllByAccountId(@Param("accountId") Integer accountId);
    public User getReferenceById(Long id);
    public boolean existsById(Long id);
}
