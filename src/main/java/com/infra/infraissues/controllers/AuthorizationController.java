package com.infra.infraissues.controllers;

import com.infra.infraissues.controllers.models.LoginModel;
import com.infra.infraissues.models.CurrentPrincipal;
import com.infra.infraissues.services.SecurityService;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthorizationController {
    private final SecurityService securityService;
    private final AuthenticationManagerBuilder authenticationManagerBuilder;

    public AuthorizationController(SecurityService securityService, AuthenticationManagerBuilder authenticationManagerBuilder) {
        this.securityService = securityService;
        this.authenticationManagerBuilder = authenticationManagerBuilder;
    }

    @PostMapping("/login")
    public ResponseEntity<HashMap<String, String>> login(@Valid @RequestBody LoginModel loginModel) {
        UsernamePasswordAuthenticationToken authenticationToken = new UsernamePasswordAuthenticationToken(
                loginModel.getUsername(),
                loginModel.getPassword()
        );

        Authentication authentication = this.authenticationManagerBuilder.getObject().authenticate(authenticationToken);
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = this.securityService.createToken(authentication);
        CurrentPrincipal currentPrincipal = (CurrentPrincipal) authentication.getPrincipal();
        HttpHeaders httpHeaders = new HttpHeaders();
        httpHeaders.setBearerAuth(jwt);
        HashMap<String, String> response = new HashMap<>();
        response.put("token", jwt);
        response.put("role", currentPrincipal.getRole());
        response.put("userId", String.valueOf(currentPrincipal.getId()));
        response.put("accountId", String.valueOf(currentPrincipal.getAccountId()));
        return new ResponseEntity<>(response, httpHeaders, HttpStatus.OK);
    }
}
