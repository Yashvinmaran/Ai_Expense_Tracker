package com.expensetracker.expense.dto.wallet;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.math.BigDecimal;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class WalletRequest {
    @NotBlank @Size(max = 100)
    private String name;
    
    @NotNull @DecimalMin("0.0")
    private BigDecimal balance;
    
    @Size(max = 10)
    private String currency;
    
    private Long userId;
}
