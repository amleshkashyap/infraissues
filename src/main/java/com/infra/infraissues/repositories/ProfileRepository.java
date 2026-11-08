package com.infra.infraissues.repositories;

import com.infra.infraissues.models.Profile;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProfileRepository extends CrudRepository<Profile, Integer> {
    @Query(
            value = """
                    SELECT *
                    FROM profiles p
                    INNER JOIN users u
                    ON p.user_id = u.id
                    WHERE u.account_id = :accountId
                    """,
            nativeQuery = true
    )
    public Optional<Profile> getProfileByUserAndAccount(@Param("userId") Integer userId, @Param("accountId") Integer accountId);
}
