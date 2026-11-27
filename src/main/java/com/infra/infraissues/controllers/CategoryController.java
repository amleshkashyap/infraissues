package com.infra.infraissues.controllers;

import com.infra.infraissues.controllers.models.BuildingModel;
import com.infra.infraissues.controllers.models.CategoryModel;
import com.infra.infraissues.exceptions.ResourceNotFoundException;
import com.infra.infraissues.models.Account;
import com.infra.infraissues.models.Building;
import com.infra.infraissues.models.Category;
import com.infra.infraissues.repositories.AccountRepository;
import com.infra.infraissues.repositories.BuildingRepository;
import com.infra.infraissues.repositories.CategoryRepository;
import jakarta.validation.Valid;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Objects;

@RestController
@RequestMapping("/api/v1/accounts/{accountId}/categories")
public class CategoryController {
    private final CategoryRepository categoryRepository;
    private final AccountRepository accountRepository;

    public CategoryController(
            CategoryRepository categoryRepository,
            AccountRepository accountRepository
    ) {
        this.categoryRepository = categoryRepository;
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
    public ResponseEntity<List<Category>> getCategories(
            @ModelAttribute("account") Account account,
            @RequestParam(defaultValue = "0") int offset,
            @RequestParam(defaultValue = "10") int limit
    ) {
        Pageable pageable = PageRequest.of(offset, limit);
        return ResponseEntity.ok(this.categoryRepository.findAllByAccountId(account.getId(), pageable));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Category> getCategory(
            @PathVariable Integer id,
            @ModelAttribute("account") Account account
    ) {
        Category category = this.categoryRepository.findByIdAndAccountId(id, account.getId()).orElse(null);
        if (Objects.isNull(category)) {
            throw new ResourceNotFoundException("Category not found");
        }
        return ResponseEntity.ok(category);
    }

    @PostMapping
    public ResponseEntity<Category> createCategory(
            @Valid @RequestBody CategoryModel categoryModel,
            @ModelAttribute("account") Account account
    ) {
        Category category = new Category();
        category.setAccount(account);
        category.setName(categoryModel.getName());
        category.setDescription(categoryModel.getDescription());
        return ResponseEntity.ok(this.categoryRepository.save(category));
    }
}
