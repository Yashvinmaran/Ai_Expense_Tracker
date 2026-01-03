package com.expensetracker.notification.service;

import com.expensetracker.notification.model.Notification;
import org.springframework.stereotype.Service;

@Service
public class BudgetAlertService {

    private final NotificationService notificationService;
    private final EmailService emailService;

    public BudgetAlertService(NotificationService notificationService,
                              EmailService emailService) {
        this.notificationService = notificationService;
        this.emailService = emailService;
    }

    public void checkBudget(Long userId, double usedPercent) {

        if (usedPercent >= 100) {
            trigger(userId, "🚨 Budget Exceeded", "You exceeded your monthly budget!");
        } else if (usedPercent >= 80) {
            trigger(userId, "⚠️ Budget Alert", "80% of your budget is used.");
        } else if (usedPercent >= 50) {
            trigger(userId, "ℹ️ Budget Update", "50% of your budget is used.");
        }
    }

    private void trigger(Long userId, String title, String message) {

        Notification n = new Notification();
        n.setUserId(userId);
        n.setTitle(title);
        n.setMessage(message);
        n.setType("IN_APP");

        notificationService.save(n);
        emailService.sendEmail(userId, title, message);
    }
}
