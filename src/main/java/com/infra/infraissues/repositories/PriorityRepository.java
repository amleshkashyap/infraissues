package com.infra.infraissues.repositories;

import com.infra.infraissues.models.Priority;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PriorityRepository extends CrudRepository<Priority, Long> {
    public Optional<Priority> findByIdAndDeviceId(@Param("id") Long id, @Param("deviceId") Long deviceId);
    public boolean existsByIdAndDeviceId(@Param("id") Long id, @Param("deviceId") Long deviceId);
    @Modifying
    @Transactional
    @Query(
            value = """
            INSERT INTO priorities (device_id, counter)
            VALUES (:deviceId, 1)
            ON DUPLICATE KEY UPDATE counter = counter + 1
            """,
            nativeQuery = true)
    void upsertCounterByDeviceId(@Param("deviceId") Long deviceId);

    @Modifying
    @Transactional
    @Query(
            value = "UPDATE priorities p SET p.counter = p.counter - 1 WHERE p.device_id = :deviceId",
            nativeQuery = true
    )
    void decreaseCounterByDeviceId(@Param("deviceId") Long deviceId);
}
