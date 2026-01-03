package com.expensetracker.notification.model;

import jakarta.persistence.*;

@Entity
@Table(name = "notification_preferences")
public class NotificationPreference {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;

    private boolean emailEnabled = true;
    private boolean inAppEnabled = true;

    // getters & setters
}
