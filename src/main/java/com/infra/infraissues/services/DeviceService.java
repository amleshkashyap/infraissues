package com.infra.infraissues.services;

import com.infra.infraissues.controllers.dto.DeviceDTO;
import com.infra.infraissues.controllers.models.DeviceModel;
import com.infra.infraissues.exceptions.ResourceNotFoundException;
import com.infra.infraissues.models.Account;
import com.infra.infraissues.models.Device;
import com.infra.infraissues.repositories.BuildingRepository;
import com.infra.infraissues.repositories.CategoryRepository;
import com.infra.infraissues.repositories.DeviceRepository;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Service
public class DeviceService {
    private final DeviceRepository deviceRepository;
    private final CategoryRepository categoryRepository;
    private final BuildingRepository buildingRepository;

    public DeviceService(
            DeviceRepository deviceRepository,
            CategoryRepository categoryRepository,
            BuildingRepository buildingRepository
    ) {
        this.deviceRepository = deviceRepository;
        this.categoryRepository = categoryRepository;
        this.buildingRepository = buildingRepository;
    }

    public List<DeviceDTO> getDeviceDTO(List<Device> devices) {
        List<DeviceDTO> deviceDTOS = new ArrayList<>();
        for (Device device: devices) {
            DeviceDTO deviceDTO = new DeviceDTO();
            deviceDTO.setId(device.getId());
            deviceDTO.setName(device.getName());
            deviceDTO.setDescription(device.getDescription());
            deviceDTO.setBuildingId(device.getBuildingId());
            deviceDTO.setFloor(device.getFloor());
            deviceDTO.setCategoryId(device.getCategoryId());
            deviceDTOS.add(deviceDTO);
        }
        return deviceDTOS;
    }

    public List<Device> getAllDevicesForAccount(Integer accountId) {
        return this.deviceRepository.findAllByAccount(accountId);
    }

    public List<Device> getAllDevicesForBuilding(Integer buildingId, Pageable pageable) {
        return this.deviceRepository.findAllByBuildingId(buildingId, pageable);
    }

    public List<Device> getAllDevicesForCategory(Integer buildingId, Pageable pageable) {
        return this.deviceRepository.findAllByCategoryId(buildingId, pageable);
    }

    public List<Device> getAllDeviceForBuildingAndFloor(Integer buildingId, int floor, Pageable pageable) {
        return this.deviceRepository.findAllByBuildingIdAndFloor(buildingId, floor, pageable);
    }

    public boolean buildingExistsByAccount(Integer buildingId, Integer accountId) {
        return this.buildingRepository.existsByIdAndAccountId(buildingId, accountId);
    }

    public boolean categoryExistsByAccount(Integer categoryId, Integer accountId) {
        return this.categoryRepository.existsByIdAndAccountId(categoryId, accountId);
    }

    public Device getDevice(Long id, Integer accountId) {
        Device device = this.deviceRepository.getDeviceInAccount(id, accountId).orElse(null);
        if (Objects.isNull(device)) {
            throw new ResourceNotFoundException("Device Not Found");
        }
        return device;
    }

    public Device createDevice(DeviceModel deviceModel, Account account) {
        if (!this.buildingRepository.existsByIdAndAccountId(deviceModel.getBuildingId(), account.getId())) {
            throw new RuntimeException("Invalid Building ID Provided");
        }
        if (!this.categoryRepository.existsByIdAndAccountId(deviceModel.getCategoryId(), account.getId())) {
            throw new RuntimeException("Invalid Category ID Provided");
        }
        Device device = new Device();
        device.setBuilding(this.buildingRepository.getReferenceById(deviceModel.getBuildingId()));
        device.setCategory(this.categoryRepository.getReferenceById(deviceModel.getCategoryId()));
        device.setName(deviceModel.getName());
        device.setFloor(deviceModel.getFloor());
        device.setDescription(deviceModel.getDescription());
        return this.deviceRepository.save(device);
    }
}
