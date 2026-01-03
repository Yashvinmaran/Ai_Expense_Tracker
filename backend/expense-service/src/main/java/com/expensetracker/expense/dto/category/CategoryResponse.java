package com.expensetracker.expense.dto.category;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CategoryResponse {
    private Long id;
    private Long userId;
    private String name;
    private String color;
}
