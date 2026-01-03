package com.expensetracker.budget.dto;

import lombok.Data;

@Data
public class AlertResponse {
    private String level;
    private String message;
}
