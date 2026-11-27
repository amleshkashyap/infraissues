package com.infra.infraissues.controllers;

import com.infra.infraissues.controllers.models.BuildingModel;
import com.infra.infraissues.controllers.models.DeviceModel;
import com.infra.infraissues.exceptions.ResourceNotFoundException;
import com.infra.infraissues.models.Account;
import com.infra.infraissues.models.Building;
import com.infra.infraissues.models.Device;
import com.infra.infraissues.repositories.AccountRepository;
import com.infra.infraissues.repositories.BuildingRepository;
import com.infra.infraissues.repositories.DeviceRepository;
import com.infra.infraissues.services.DeviceService;
import jakarta.validation.Valid;
import org.apache.coyote.BadRequestException;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;

@RestController
@RequestMapping("/api/v1/accounts/{accountId}/devices")
public class DeviceController {
    private final DeviceService deviceService;
    private final AccountRepository accountRepository;

    public DeviceController(
            DeviceService deviceService,
            AccountRepository accountRepository
    ) {
        this.deviceService = deviceService;
        this.accountRepository = accountRepository;
    }

    @ModelAttribute("account")
    public Account getAccount(@PathVariable Integer accountId) {
        Account account = this.accountRepository.findById(accountId).orElse(null);
        if (account == null) {
            throw new RuntimeException("Account Not Found");
        }
        return account;
    }

    @GetMapping
    public ResponseEntity<List<Device>> getDevices(
            @ModelAttribute("account") Account account,
            @RequestParam(required = false) Integer buildingId,
            @RequestParam(required = false) Integer floor,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(defaultValue = "0") int offset,
            @RequestParam(defaultValue = "10") int limit
    ) {
        Pageable pageable = PageRequest.of(offset, limit);
        if (!Objects.isNull(buildingId)) {
            if (!this.deviceService.buildingExistsByAccount(buildingId, account.getId())) {
                return new ResponseEntity<>(HttpStatus.FORBIDDEN);
            }
            if (!Objects.isNull(floor)) {
                return ResponseEntity.ok(this.deviceService.getAllDeviceForBuildingAndFloor(buildingId, floor, pageable));
            }
            return ResponseEntity.ok(this.deviceService.getAllDevicesForBuilding(buildingId, pageable));
        } else if (!Objects.isNull(categoryId)) {
            if (!this.deviceService.categoryExistsByAccount(categoryId, account.getId())) {
                return new ResponseEntity<>(HttpStatus.FORBIDDEN);
            }
            return ResponseEntity.ok(this.deviceService.getAllDevicesForCategory(categoryId, pageable));
        }
        return ResponseEntity.ok(this.deviceService.getAllDevicesForAccount(account.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Device> getDevice(
            @PathVariable Long id,
            @ModelAttribute("account") Account account
    ) {
        return ResponseEntity.ok(this.deviceService.getDevice(id, account.getId()));
    }

    @PostMapping
    public ResponseEntity<Device> createDevice(
            @Valid @RequestBody DeviceModel deviceModel,
            @ModelAttribute("account") Account account
    ) {
        return ResponseEntity.ok(this.deviceService.createDevice(deviceModel, account));
    }
}
