package com.infra.infraissues.repositories;

import com.infra.infraissues.models.User;
import org.jspecify.annotations.NonNull;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends CrudRepository<User, Long> {
    Optional<User> findOneWithRolesByEmailIgnoreCase(String email);
    public List<User> findAllByAccountId(@Param("accountId") Integer accountId, Pageable pageable);
    public Optional<User> getReferenceById(Long id);
    public boolean existsById(@NonNull Long id);
    @Query(
            value = """
                        SELECT u.*
                        from users u
                        inner join roles r
                        on u.role_id = r.id
                        where r.name = 'ROLE_ADMIN'
                        and u.account_id = :accountId
                        limit 1
                    """,
            nativeQuery = true
    )
    public User findFirstAdminForAccount(@Param("accountId") Integer accountId);

    @Query(
            value = """
                        SELECT u.*
                        from users u
                        inner join roles r
                        on u.role_id = r.id
                        where r.name = 'ROLE_STAFF'
                        and u.account_id = :accountId
                    """,
            nativeQuery = true
    )
    public List<User> findAllStaffByAccountId(@Param("accountId") Integer accountId, Pageable pageable);
}
