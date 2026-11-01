package com.infra.infraissues.controllers.dto;

import com.infra.infraissues.models.User;
import lombok.Data;

import java.util.Objects;

@Data
public class UserDTO {
    private Long id;
    private String email;
    private String name;
    private String roleName;
    private String mobileNumber;

    public UserDTO(User user) {
        this.id = user.getId();
        this.email = user.getEmail();
        this.name = user.getFirstName() + " " + user.getLastName();
        this.roleName = user.getRole().getName();
        this.mobileNumber = user.getMobileNumber();
    }
}