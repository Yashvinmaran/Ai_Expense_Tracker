package com.expensetracker.budget.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "alerts")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Alert {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long budgetId;
    private String message;

    @Enumerated(EnumType.STRING)
    private AlertLevel level;
}
