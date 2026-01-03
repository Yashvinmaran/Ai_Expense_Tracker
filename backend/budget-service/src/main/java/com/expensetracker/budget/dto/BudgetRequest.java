package com.expensetracker.budget.dto;

import lombok.Data;

@Data
public class BudgetRequest {
    private Integer year;
    private Integer month;
    private Double monthlyLimit;
}
