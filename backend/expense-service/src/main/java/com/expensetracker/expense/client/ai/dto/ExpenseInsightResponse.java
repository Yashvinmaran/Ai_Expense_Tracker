package com.expensetracker.expense.client.ai.dto;

import lombok.Data;

@Data
public class ExpenseInsightResponse {
    private String summary;           // e.g., "Your food spending increased by 12%"
    private String recommendedAction; // e.g., "Reduce outside food by ₹2000"
    private String chartType;         // pie / bar / line
}
