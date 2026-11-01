package com.infra.infraissues.controllers;

import com.infra.infraissues.controllers.dto.SortedIssuesDTO;
import com.infra.infraissues.controllers.models.DeviceModel;
import com.infra.infraissues.controllers.models.IssueModel;
import com.infra.infraissues.models.Account;
import com.infra.infraissues.models.Device;
import com.infra.infraissues.models.Issue;
import com.infra.infraissues.repositories.AccountRepository;
import com.infra.infraissues.services.DeviceService;
import com.infra.infraissues.services.IssueService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/accounts/{accountId}/issues")
public class IssueController {
    private final IssueService issueService;
    private final AccountRepository accountRepository;

    public IssueController(
            IssueService issueService,
            AccountRepository accountRepository
    ) {
        this.issueService = issueService;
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
    public ResponseEntity<List<SortedIssuesDTO>> getDevices(@ModelAttribute("account") Account account) {
        return ResponseEntity.ok(this.issueService.getTopIssues(account));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Issue> getIssue(
            @PathVariable Long id,
            @ModelAttribute("account") Account account
    ) {
        return ResponseEntity.ok(this.issueService.getIssueById(id, account));
    }

    @PostMapping
    public ResponseEntity<Issue> createIssue(
            @RequestBody IssueModel issueModel,
            @ModelAttribute("account") Account account
    ) {
        return ResponseEntity.ok(this.issueService.createIssue(issueModel, account));
    }
}
