package com.expensetracker.budget.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "budgets")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Budget {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private Integer year;
    
    @Column(name = "`month`")
    private Integer month;

    private Double monthlyLimit;
    private Double usedAmount;

    private Double usagePercentage;

    @Enumerated(EnumType.STRING)
    private AlertLevel alertLevel;
}
