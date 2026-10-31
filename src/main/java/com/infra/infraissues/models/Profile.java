package com.infra.infraissues.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "profiles")
@NoArgsConstructor
public class Profile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column
    private Boolean emailNotifications;

    @JoinColumn(name = "user_id", referencedColumnName = "id")
    @OneToOne
    private User user;
}
