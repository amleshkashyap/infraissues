package com.infra.infraissues.models;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.Data;

import java.io.Serializable;
import java.util.List;

@Entity
@Table(name = "issues")
@Data
public class Issue implements Serializable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JoinColumn(name = "device_id", referencedColumnName = "id")
    @ManyToOne
    @JsonBackReference
    private Device device;

    @Column(name = "device_id", insertable = false, updatable = false)
    private Long deviceId;

    @JoinColumn(name = "created_by", referencedColumnName = "id")
    @ManyToOne
    @JsonBackReference
    private User createdBy;

    @JoinColumn(name = "assigned_to", referencedColumnName = "id")
    @ManyToOne
    @JsonBackReference
    private User assignedTo;

    @Column
    private Long createdAt;

    @Column
    private String heading;

    @Column
    private String details;

    @OneToMany(cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY, mappedBy = "issue")
    @JsonManagedReference
    private List<IssueStatus> issueStatuses;
}
