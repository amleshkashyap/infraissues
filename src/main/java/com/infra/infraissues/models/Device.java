package com.infra.infraissues.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.Data;

import java.io.Serializable;

@Entity
@Table(name = "devices")
@Data
public class Device implements Serializable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String name;

    @JoinColumn(name = "building_id", referencedColumnName = "id")
    @ManyToOne
    @JsonBackReference
    private Building building;

    @Column
    private Integer floor;

    @JoinColumn(name = "category_id", referencedColumnName = "id")
    @ManyToOne
    @JsonBackReference
    private Category category;
}
