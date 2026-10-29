package com.infra.infraissues.controllers.models;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginModel {
    @NotNull
    private String username;

    @NotNull
    private String password;
}