package com.expensetracker.expense.client.ai.dto;

import lombok.Data;

@Data
public class AISuggestionResponse {
    private String suggestion;
    private String emoji;
}
