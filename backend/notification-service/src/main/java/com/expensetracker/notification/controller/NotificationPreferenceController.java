package com.expensetracker.notification.controller;

import com.expensetracker.notification.model.NotificationPreference;
import com.expensetracker.notification.service.NotificationPreferenceService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/notification-preferences")
public class NotificationPreferenceController {

    private final NotificationPreferenceService service;

    public NotificationPreferenceController(NotificationPreferenceService service) {
        this.service = service;
    }

    @GetMapping("/{userId}")
    public NotificationPreference get(@PathVariable Long userId) {
        return service.get(userId);
    }

    @PostMapping
    public NotificationPreference save(@RequestBody NotificationPreference pref) {
        return service.save(pref);
    }
}
