package com.infra.infraissues.configs;

import com.infra.infraissues.models.Account;
import com.infra.infraissues.models.Role;
import com.infra.infraissues.models.User;
import com.infra.infraissues.repositories.AccountRepository;
import com.infra.infraissues.repositories.RoleRepository;
import com.infra.infraissues.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {
    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (accountRepository.count() == 0) {
            Account account = new Account();
            account.setName("FirstAccount");
            accountRepository.save(account);
            Role role = new Role("ROLE_ADMIN");
            role = roleRepository.save(role);
            User user = new User();
            user.setEmail("admin@gmail.com");
            user.setFirstName("Admin");
            user.setLastName("User");
            user.setPassword(this.passwordEncoder.encode("admin123"));
            user.setRole(role);
            user.setAccount(account);
            userRepository.save(user);
            System.out.println("Added role admin along with an admin user.");
        }
        if (roleRepository.countRolesByName("ROLE_STAFF") == 0) {
            roleRepository.save(new Role("ROLE_STAFF"));
            System.out.println("Added role staff");
        }
        if (roleRepository.countRolesByName("ROLE_FACULTY") == 0) {
            roleRepository.save(new Role("ROLE_FACULTY"));
            System.out.println("Added role faculty");
        }
        if (roleRepository.countRolesByName("ROLE_STUDENT") == 0) {
            roleRepository.save(new Role("ROLE_STUDENT"));
            System.out.println("Added role student");
        }
    }
}