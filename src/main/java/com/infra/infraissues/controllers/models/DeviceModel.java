package com.infra.infraissues.controllers.models;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DeviceModel {
    @NotNull
    private Integer buildingId;
    @NotNull
    private Integer categoryId;
    @NotNull
    private Integer floor;
    @NotNull
    private String name;
}
