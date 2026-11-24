package com.infra.infraissues.controllers.models;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CategoryModel {
    @NotNull
    private String name;

    @NotNull
    private String description;
}
