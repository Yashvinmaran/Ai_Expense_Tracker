package com.expensetracker.expense.client.ai.dto;

import lombok.Data;
import java.util.List;

@Data
public class ExpenseInsightRequest {
    private Long userId;
    private List<Double> last30DaysExpenses;
}
