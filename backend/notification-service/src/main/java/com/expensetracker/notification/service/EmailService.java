package com.expensetracker.notification.service;

import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Async
    public void sendEmail(Long userId, String subject, String body) {
        // integrate SMTP / SES / SendGrid later
        System.out.println("📧 Email sent to user " + userId);
        System.out.println(subject + " - " + body);
    }
}
