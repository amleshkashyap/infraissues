package com.infra.infraissues.services;

import com.infra.infraissues.controllers.models.DeviceModel;
import com.infra.infraissues.exceptions.ResourceNotFoundException;
import com.infra.infraissues.models.Account;
import com.infra.infraissues.models.Device;
import com.infra.infraissues.repositories.BuildingRepository;
import com.infra.infraissues.repositories.CategoryRepository;
import com.infra.infraissues.repositories.DeviceRepository;
import org.springframework.stereotype.Service;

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

    public List<Device> getAllDevicesForAccount(Integer accountId) {
        return this.deviceRepository.findAllByAccount(accountId);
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
        return this.deviceRepository.save(device);
    }
}
