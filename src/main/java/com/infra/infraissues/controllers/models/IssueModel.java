package com.infra.infraissues.controllers.models;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class IssueModel {
    @NotNull
    private Long deviceId;
    @NotNull
    private Integer userId;
    @NotNull
    private String message;
}