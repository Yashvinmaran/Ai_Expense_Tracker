package com.expensetracker.budget.service;

import com.expensetracker.budget.model.AlertLevel;
import org.springframework.stereotype.Component;

@Component
public class BudgetCalculator {

    public double calculateUsagePercentage(double used, double limit) {
        return (used / limit) * 100;
    }

    public AlertLevel calculateAlertLevel(double percentage) {
        if (percentage < 70) return AlertLevel.GREEN;
        if (percentage < 90) return AlertLevel.YELLOW;
        return AlertLevel.RED;
    }
}
