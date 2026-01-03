package com.expensetracker.expense.client.dto;

import lombok.Data;

@Data
public class UserProfileInfo {
    private Long userId;
    private String name;
    private String theme;
    private Double monthlyBudget;
    private boolean notificationsEnabled;
}
