package com.expensetracker.expense.dto;

import lombok.Data;

@Data
public class AuthUserInfo {
    private Long userId;
    private String email;
    private String role;
    private boolean valid;
}
