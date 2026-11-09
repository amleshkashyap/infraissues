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

    @Column
    private String description;

    @JoinColumn(name = "building_id", referencedColumnName = "id")
    @ManyToOne
    @JsonBackReference
    private Building building;

    @Column(name = "building_id", insertable = false, updatable = false)
    private Integer buildingId;

    @Column
    private Integer floor;

    @JoinColumn(name = "category_id", referencedColumnName = "id")
    @ManyToOne
    @JsonBackReference
    private Category category;

    @Column(name = "category_id", insertable = false, updatable = false)
    private Integer categoryId;
}
