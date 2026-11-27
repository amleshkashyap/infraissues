package com.infra.infraissues.controllers;

import com.infra.infraissues.controllers.models.BuildingModel;
import com.infra.infraissues.controllers.models.ProfileModel;
import com.infra.infraissues.exceptions.ResourceNotFoundException;
import com.infra.infraissues.models.Account;
import com.infra.infraissues.models.Building;
import com.infra.infraissues.models.Profile;
import com.infra.infraissues.repositories.AccountRepository;
import com.infra.infraissues.repositories.BuildingRepository;
import com.infra.infraissues.repositories.ProfileRepository;
import com.infra.infraissues.repositories.UserRepository;
import com.infra.infraissues.services.UserService;
import jakarta.validation.Valid;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;

@RestController
@RequestMapping("/api/v1/accounts/{accountId}/users/{userId}/profile")
public class ProfileController {
    private final AccountRepository accountRepository;
    private final UserService userService;

    public ProfileController(
            AccountRepository accountRepository,
            UserService userService
    ) {
        this.accountRepository = accountRepository;
        this.userService = userService;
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
    public ResponseEntity<Profile> getProfile(
            @PathVariable Long userId,
            @ModelAttribute("account") Account account
    ) {
        return ResponseEntity.ok(this.userService.getUserProfile(userId, account));
    }

    @PostMapping
    public ResponseEntity<Profile> createProfile(
            @Valid @RequestBody ProfileModel profileModel,
            @PathVariable Long userId
    ) {
        return ResponseEntity.ok(this.userService.createUserProfile(userId, profileModel.getEmailNotifications()));
    }
}
