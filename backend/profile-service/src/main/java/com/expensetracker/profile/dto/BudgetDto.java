
package com.expensetracker.profile.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BudgetDto {

    @NotNull
    @DecimalMin(value = "0.0", inclusive = true, message = "Budget must be >= 0")
    private BigDecimal monthlyBudget;
}
