package com.expensetracker.expense.client.ai.dto;

import lombok.Data;

@Data
public class AISuggestionRequest {
    private Long userId;
    private String message;
    private Double monthlyBudget;
}
