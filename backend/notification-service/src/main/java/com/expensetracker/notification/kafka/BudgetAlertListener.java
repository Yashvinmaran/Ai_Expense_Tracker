package com.expensetracker.notification.kafka;

import com.expensetracker.notification.service.BudgetAlertService;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class BudgetAlertListener {

    private final BudgetAlertService budgetAlertService;

    public BudgetAlertListener(BudgetAlertService budgetAlertService) {
        this.budgetAlertService = budgetAlertService;
    }

    @KafkaListener(topics = "budget-alerts", groupId = "notification-group")
    public void consume(Map<String, Object> payload) {

        Long userId = Long.valueOf(payload.get("userId").toString());
        double usedPercent = Double.parseDouble(payload.get("usedPercent").toString());

        budgetAlertService.checkBudget(userId, usedPercent);
    }
}
