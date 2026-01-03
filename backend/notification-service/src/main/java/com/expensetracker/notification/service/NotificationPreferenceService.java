package com.expensetracker.notification.service;

import com.expensetracker.notification.model.NotificationPreference;
import com.expensetracker.notification.repository.NotificationPreferenceRepository;
import org.springframework.stereotype.Service;

@Service
public class NotificationPreferenceService {

    private final NotificationPreferenceRepository repo;

    public NotificationPreferenceService(NotificationPreferenceRepository repo) {
        this.repo = repo;
    }

    public NotificationPreference get(Long userId) {
        return repo.findByUserId(userId)
                .orElseGet(() -> repo.save(new NotificationPreference()));
    }

    public NotificationPreference save(NotificationPreference pref) {
        return repo.save(pref);
    }
}
