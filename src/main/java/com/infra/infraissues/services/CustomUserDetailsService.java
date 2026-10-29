package com.infra.infraissues.services;

import com.infra.infraissues.models.CurrentPrincipal;
import com.infra.infraissues.repositories.UserRepository;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Component;

@Component("userDetailsService")
public class CustomUserDetailsService implements UserDetailsService {
    private final UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public CurrentPrincipal loadUserByUsername(final String username) {
        return this.userRepository
                .findOneWithRolesByEmailIgnoreCase(username)
                .map(this::createSpringSecurityUser)
                .orElseThrow(() -> new UsernameNotFoundException("Can't find username"));
    }

    private CurrentPrincipal createSpringSecurityUser(com.infra.infraissues.models.User user) {
        return new CurrentPrincipal(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getPassword(),
                user.getUsername(),
                user.getAccountId(),
                user.getRole().getName()
        );
    }
}