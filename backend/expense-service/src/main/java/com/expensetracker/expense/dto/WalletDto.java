package com.expensetracker.expense.dto;

import lombok.*;
import java.math.BigDecimal;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class WalletDto {
    private Long id;
    private Long userId;
    private String name;
    private BigDecimal balance;
    private String currency;
}
