package com.infra.infraissues.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.infra.infraissues.controllers.models.UserModel;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.io.Serializable;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
public class User implements Serializable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column
    private String firstName;

    @Column
    private String lastName;

    @Column(unique = true)
    private String email;

    @Column
    private String password;

    @Column(unique = true)
    private String username;

    @Column(unique = true)
    private String mobileNumber;

    @JoinColumn(name = "account_id", referencedColumnName = "id")
    @ManyToOne(fetch = FetchType.LAZY)
    @JsonBackReference
    private Account account;

    @Column(name = "account_id", insertable = false, updatable = false)
    private Integer accountId;

    @JoinColumn(name = "role_id", referencedColumnName = "id")
    @ManyToOne(fetch = FetchType.EAGER)
    private Role role;

    @OneToOne
    private Profile profile;

    public User (UserModel userModel, Account account, Role role, PasswordEncoder passwordEncoder) {
        this.email = userModel.getEmail();
        this.firstName = userModel.getFirstName();
        this.lastName = userModel.getLastName();
        this.password = passwordEncoder.encode(userModel.getPassword());
        this.account = account;
        this.role = role;
        this.mobileNumber = userModel.getMobileNumber();
    }
}
