package com.infra.infraissues.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import lombok.Data;

import java.io.Serializable;

@Entity
@Table(name = "priorities")
@Data
public class Priority implements Serializable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JoinColumn(name = "device_id", referencedColumnName = "id")
    @OneToOne
    @JsonBackReference
    private Device device;

    @Column
    @Min(value = 1)
    private Long count;
}
