
package com.expensetracker.profile.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "profiles", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"user_id"})
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // target user id from auth service (external). Keep nullable=false if always present.
    @Column(name = "user_id", nullable = false, unique = true)
    private Long userId;

    @Column(length = 100)
    private String name;

    @Column(length = 150)
    private String email;

    @Column(length = 1000)
    private String bio;

    // stores either local path or S3 URL
    @Column(name = "picture_url", length = 1000)
    private String pictureUrl;

    // theme: "dark"/"neon"/"light" etc
    @Column(length = 50)
    private String theme;

    @Column(name = "monthly_budget", precision = 12, scale = 2)
    private BigDecimal monthlyBudget;

    // notification settings can be expanded; keep simple boolean primary switch
    @Column(name = "notifications_enabled")
    private Boolean notificationsEnabled = true;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at")
    private Instant updatedAt;

    @PrePersist
    public void prePersist() {
        createdAt = Instant.now();
        updatedAt = createdAt;
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = Instant.now();
    }
}
