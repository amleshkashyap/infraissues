package com.infra.infraissues.configs;

import com.infra.infraissues.models.Role;
import com.infra.infraissues.models.User;
import com.infra.infraissues.repositories.RoleRepository;
import com.infra.infraissues.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {
    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        if (roleRepository.countRolesByName("ROLE_ADMIN") == 0) {
            Role role = new Role("ROLE_ADMIN");
            role = roleRepository.save(role);
            User user = new User();
            user.setEmail("admin@gmail.com");
            user.setFirstName("Admin");
            user.setLastName("User");
            user.setPassword("admin123");
            user.setRole(role);
            userRepository.save(user);
            System.out.println("Added role admin along with an admin user.");
        }
        if (roleRepository.countRolesByName("ROLE_CUSTOMER") == 0) {
            roleRepository.save(new Role("ROLE_CUSTOMER"));
            System.out.println("Added role customer");
        }
        if (roleRepository.countRolesByName("ROLE_OWNER") == 0) {
            roleRepository.save(new Role("ROLE_OWNER"));
            System.out.println("Added role owner");
        }
    }
}