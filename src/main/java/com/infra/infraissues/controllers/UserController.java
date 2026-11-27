package com.infra.infraissues.controllers;

import com.infra.infraissues.controllers.dto.UserDTO;
import com.infra.infraissues.controllers.models.UserModel;
import com.infra.infraissues.exceptions.ResourceNotFoundException;
import com.infra.infraissues.models.Account;
import com.infra.infraissues.models.User;
import com.infra.infraissues.repositories.AccountRepository;
import com.infra.infraissues.services.GmailNotificationService;
import com.infra.infraissues.services.UserService;
import jakarta.validation.Valid;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;

@RestController
@RequestMapping("/api/v1/accounts/{accountId}/users")
public class UserController {
    private final UserService userService;
    private final AccountRepository accountRepository;
    private final GmailNotificationService gmailNotificationService;

    public UserController(
            UserService userService,
            AccountRepository accountRepository,
            GmailNotificationService gmailNotificationService
    ) {
        this.userService = userService;
        this.accountRepository = accountRepository;
        this.gmailNotificationService = gmailNotificationService;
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
    public ResponseEntity<List<UserDTO>> getUsers(
            @PathVariable Integer accountId,
            @RequestParam(required = false) String roleName,
            @RequestParam(defaultValue = "0") int offset,
            @RequestParam(defaultValue = "10") int limit
    ) {
        Pageable pageable = PageRequest.of(offset, limit);
        if (!Objects.isNull(roleName)) {
            if (roleName.equals("ROLE_STAFF")) {
                return ResponseEntity.ok(this.userService.getStaffUsersByAccount(accountId, pageable));
            }
        }
        return ResponseEntity.ok(this.userService.getUsersByAccount(accountId, pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserDTO> getUser(@PathVariable Long id) {
        return ResponseEntity.ok(this.userService.getUserDTOById(id));
    }

    @PostMapping
    public ResponseEntity<UserDTO> createUser(
            @ModelAttribute("account") Account account,
            @Valid @RequestBody UserModel userModel
    ) {
        return ResponseEntity.ok(this.userService.createUser(userModel, account));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<UserDTO> patchUser(
            @PathVariable Long id,
            @RequestBody UserModel userModel
    ) {
        User user = this.userService.getUserById(id).orElse(null);
        String firstName = userModel.getFirstName();
        String lastName = userModel.getLastName();
        String mobileNumber = userModel.getMobileNumber();
        if (Objects.isNull(user)) {
            throw new ResourceNotFoundException("User Not Found");
        }
        if (!Objects.isNull(firstName)) {
            user.setFirstName(firstName);
        }
        if (!Objects.isNull(lastName)) {
            user.setLastName(lastName);
        }
        if (!Objects.isNull(mobileNumber)) {
            user.setMobileNumber(mobileNumber);
        }
        return ResponseEntity.ok(this.userService.saveUser(user));
    }

    @GetMapping("/sendEmail")
    public ResponseEntity<String> sendEmail() {
        String fromEmail = "kashyapamlesh@gmail.com";
        String toEmail = "kashyapamlesh@gmail.com";
        try {
            this.gmailNotificationService.sendEmail(fromEmail, toEmail);
        } catch (Exception ex) {
            System.out.println(ex.getMessage());
            return ResponseEntity.internalServerError().build();
        }
        return ResponseEntity.ok("Sent");
    }
}
