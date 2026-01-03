package com.expensetracker.expense.dto;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ExpenseFilter {
    private LocalDate fromDate;
    private LocalDate toDate;
    private Long categoryId;
    private Long walletId;
    private BigDecimal minAmount;
    private BigDecimal maxAmount;
    private String search;
}
