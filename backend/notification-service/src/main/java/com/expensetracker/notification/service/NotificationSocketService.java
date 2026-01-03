package com.expensetracker.notification.service;

import com.expensetracker.notification.model.Notification;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class NotificationSocketService {

    private final SimpMessagingTemplate messagingTemplate;

    public NotificationSocketService(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    public void push(Notification notification) {
        messagingTemplate.convertAndSend(
                "/topic/notifications/" + notification.getUserId(),
                notification
        );
    }
}
