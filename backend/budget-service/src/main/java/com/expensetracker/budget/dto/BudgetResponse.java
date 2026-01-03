package com.expensetracker.budget.dto;

import lombok.Data;

@Data
public class BudgetResponse {
    private Long id;
    private Double monthlyLimit;
    private Double usedAmount;
    private Double usagePercentage;
    private String alertLevel;
}
