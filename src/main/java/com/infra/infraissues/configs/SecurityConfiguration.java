package com.infra.infraissues.configs;

import com.infra.infraissues.filters.JwtAuthFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableMethodSecurity
public class SecurityConfiguration {
    private final JwtAuthFilter jwtAuthFilter;

    public SecurityConfiguration(JwtAuthFilter jwtAuthFilter) {
        this.jwtAuthFilter = jwtAuthFilter;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity httpSecurity) throws Exception {
        httpSecurity
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(authz ->
                                authz
                                        .requestMatchers("/api/v1/auth/login").permitAll()
                                        .requestMatchers("/ws/updates").permitAll()
                                        .requestMatchers("/swagger-ui/**", "/swagger-ui.html", "/v3/api-docs/**").permitAll()
                                        .requestMatchers("/api/v1/accounts/{accountId}/users/{id}").authenticated()
                                        .requestMatchers("/api/v1/accounts/{accountId}/users").hasAuthority("ROLE_ADMIN")
                                        .requestMatchers(HttpMethod.GET, "/api/v1/accounts/{accountId}/buildings").authenticated()
                                        .requestMatchers(HttpMethod.GET, "/api/v1/accounts/{accountId}/categories").authenticated()
                                        .requestMatchers(HttpMethod.GET, "/api/v1/accounts/{accountId}/devices").authenticated()
                                        .requestMatchers("/api/v1/accounts/{accountId}/issues").authenticated()
                                        .requestMatchers("/api/v1/**").hasAuthority("ROLE_ADMIN")
                                        .anyRequest().authenticated()
                )
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .addFilterBefore(this.jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return httpSecurity.build();
    }
}