
package com.expensetracker.profile.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ThemePreferenceDto {

    // limit to expected values; add allowed values here
    @NotBlank
    @Pattern(regexp = "^(dark|neon|light)$", message = "theme must be one of: dark, neon, light")
    private String theme;
}
