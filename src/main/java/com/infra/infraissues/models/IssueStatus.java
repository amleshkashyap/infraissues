package com.infra.infraissues.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.Data;

import java.io.Serializable;

@Entity
@Table(name = "issue_statuses")
@Data
public class IssueStatus implements Serializable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JoinColumn(name = "issue_id", referencedColumnName = "id")
    @ManyToOne
    @JsonBackReference
    private Issue issue;

    @Column
    private String status;

    @Column
    private Long createdAt;
}
