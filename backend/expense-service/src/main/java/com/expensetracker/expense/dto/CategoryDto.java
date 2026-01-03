package com.expensetracker.expense.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CategoryDto {
    private Long id;
    private Long userId;
    private String name;
    private String color;
}
