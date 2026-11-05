package com.infra.infraissues.models;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.sql.Date;

@Entity
@Table(name = "assignment_histories")
@Data
@NoArgsConstructor
public class AssignmentHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JoinColumn(name = "assigned_to", referencedColumnName = "id", nullable = false)
    @ManyToOne
    private User assignedTo;

    @JoinColumn(name = "assigned_from", referencedColumnName = "id")
    @ManyToOne
    private User assignedFrom;

    @JoinColumn(name = "issue_id", referencedColumnName = "id", nullable = false)
    @ManyToOne
    private Issue issue;

    @Column
    private long assignedOn;

    @Column
    private String reason;
}