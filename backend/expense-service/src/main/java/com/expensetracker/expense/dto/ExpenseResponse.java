package com.expensetracker.expense.dto;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ExpenseResponse {
    private Long id;
    private Long userId;
    private String title;
    private String note;
    private BigDecimal amount;
    private LocalDateTime expenseDate;
    private CategoryDto category;
    private WalletDto wallet;
    private String currency;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
