package com.expensetracker.expense.dto;

import lombok.*;
import java.math.BigDecimal;
import java.util.Map;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MonthlyReportDto {
    private String month; // e.g., "2025-12"
    private BigDecimal total;
    private Map<String, BigDecimal> byCategory;
    private Map<String, BigDecimal> byWallet;
}
