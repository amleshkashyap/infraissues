package com.infra.infraissues.controllers;

import com.infra.infraissues.controllers.models.BuildingModel;
import com.infra.infraissues.exceptions.ResourceNotFoundException;
import com.infra.infraissues.models.Account;
import com.infra.infraissues.models.Building;
import com.infra.infraissues.repositories.AccountRepository;
import com.infra.infraissues.repositories.BuildingRepository;
import jakarta.validation.Valid;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;

@RestController
@RequestMapping("/api/v1/accounts/{accountId}/buildings")
public class BuildingController {
    private final BuildingRepository buildingRepository;
    private final AccountRepository accountRepository;

    public BuildingController(
            BuildingRepository buildingRepository,
            AccountRepository accountRepository
    ) {
        this.buildingRepository = buildingRepository;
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
    public ResponseEntity<List<Building>> getBuildings(
            @ModelAttribute("account") Account account,
            @RequestParam(defaultValue = "0") int offset,
            @RequestParam(defaultValue = "10") int limit
    ) {
        Pageable pageable = PageRequest.of(offset, limit);
        return ResponseEntity.ok(this.buildingRepository.findAllByAccountId(account.getId(), pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Building> getBuilding(
            @PathVariable Integer id,
            @ModelAttribute("account") Account account
    ) {
        Building building = this.buildingRepository.findById(id).orElse(null);
        if (Objects.isNull(building)) {
            throw new ResourceNotFoundException("Building not found");
        }
        if (!Objects.equals(building.getAccountId(), account.getId())) {
            throw new ResourceNotFoundException("Building not found");
        }
        return ResponseEntity.ok(building);
    }

    @PostMapping
    public ResponseEntity<Building> createBuilding(
            @Valid @RequestBody BuildingModel buildingModel,
            @ModelAttribute("account") Account account
    ) {
        Building building = new Building();
        building.setAccount(account);
        building.setName(buildingModel.getName());
        building.setFloors(buildingModel.getFloors());
        building.setDescription(buildingModel.getDescription());
        return ResponseEntity.ok(this.buildingRepository.save(building));
    }
}
