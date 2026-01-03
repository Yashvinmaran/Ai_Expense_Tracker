
package com.expensetracker.profile.dto;

import lombok.*;

import java.math.BigDecimal;
import java.time.Instant;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProfileResponse {
    private Long id;
    private Long userId;
    private String name;
    private String email;
    private String bio;
    private String pictureUrl;
    private String theme;
    private BigDecimal monthlyBudget;
    private Boolean notificationsEnabled;
    private Instant createdAt;
    private Instant updatedAt;
}
