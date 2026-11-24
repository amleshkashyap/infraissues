package com.infra.infraissues.controllers.models;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class BuildingModel {
    @NotNull
    private String name;

    private String description;

    @NotNull
    private Integer floors;
}
