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
    private Long userId;

    @NotNull
    private String heading;

    @NotNull
    private String details;

    private Long assignedTo;
    private String issueState;
}