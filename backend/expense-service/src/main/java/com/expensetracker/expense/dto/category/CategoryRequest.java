package com.expensetracker.expense.dto.category;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class CategoryRequest {
    @NotBlank @Size(max = 100)
    private String name;
    
    @Size(max = 7)
    private String color; // hex color code
    
    private Long userId;
}
