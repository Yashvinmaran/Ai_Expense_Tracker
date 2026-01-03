package com.expensetracker.expense.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ExpenseRequest {
    @NotNull
    private Long userId;

    @NotBlank @Size(max = 200)
    private String title;

    @Size(max = 1000)
    private String note;

    @NotNull @DecimalMin("0.0")
    private BigDecimal amount;

    @NotNull
    private LocalDateTime expenseDate;

    private Long categoryId;

    private Long walletId;

    @Size(max = 10)
    private String currency;
}
