package com.infra.infraissues.repositories;

import com.infra.infraissues.models.Device;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DeviceRepository extends CrudRepository<Device, Long> {
    public Optional<Device> findByIdAndBuildingId(@Param("id") Long id, @Param("buildingId") Integer buildingId);
    public boolean existsByIdAndBuildingId(@Param("id") Long id, @Param("buildingId") Integer buildingId);
    public Device getReferenceById(Long id);
    public List<Device> findAllByCategoryId(@Param("categoryId") Integer categoryId, Pageable pageable);
    public List<Device> findAllByBuildingId(@Param("buildingId") Integer buildingId, Pageable pageable);
    public List<Device> findAllByBuildingIdAndFloor(@Param("buildingId") Integer buildingId, @Param("floor") int floor, Pageable pageable);

    @Query(
            value = """
            SELECT d.*
            FROM devices d
            INNER JOIN buildings b
            ON b.id = d.building_id
            AND b.account_id = :accountId;
            """,
            nativeQuery = true
    )
    public List<Device> findAllByAccount(@Param("accountId") Integer accountId);

    @Query(
            value = """
            SELECT COUNT(*)
            FROM devices d
            INNER JOIN buildings b
            ON b.id = d.building_id
            WHERE d.id = :id
            AND b.account_id = :accountId;
            """,
            nativeQuery = true
    )
    public int checkIfDeviceInAccount(@Param("id") Long id, @Param("accountId") Integer accountId);

    @Query(
            value = """
            SELECT d.*
            FROM devices d
            INNER JOIN buildings b
            ON b.id = d.building_id
            WHERE d.id = :id
            AND b.account_id = :accountId;
            """,
            nativeQuery = true
    )
    public Optional<Device> getDeviceInAccount(@Param("id") Long id, @Param("accountId") Integer accountId);
}