
package com.expensetracker.profile.dto;

import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotificationSettingsDto {
    @NotNull
    private Boolean notificationsEnabled;
}
