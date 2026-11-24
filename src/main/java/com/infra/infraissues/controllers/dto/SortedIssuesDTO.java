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
    private String heading;
    private Long createdOn;
    private Long lastUpdatedOn;
    private String status;
    private Long count;
}
