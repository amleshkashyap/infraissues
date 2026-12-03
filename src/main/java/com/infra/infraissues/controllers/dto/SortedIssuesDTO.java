package com.infra.infraissues.controllers.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SortedIssuesDTO {
    private Long id;
    private Long deviceId;
    private String deviceName;
    private Long createdBy;
    private String firstName;
    private String lastName;
    private String heading;
    private String details;
    private Long createdOn;
    private Long lastUpdatedOn;
    private String status;
    private Long count;
    private String categoryName;
}
