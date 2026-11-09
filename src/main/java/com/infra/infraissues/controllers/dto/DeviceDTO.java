package com.infra.infraissues.controllers.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DeviceDTO {
    public Long id;
    public String name;
    public String description;
    public Integer buildingId;
    public int floor;
    public Integer categoryId;
}
