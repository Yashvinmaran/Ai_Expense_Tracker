package com.expensetracker.analytics.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MonthlyReport {
    private String month;
    private BigDecimal total;
    private BigDecimal average;
    private Map<String, BigDecimal> byCategory;
}
