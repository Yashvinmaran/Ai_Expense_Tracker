package com.expensetracker.notification.controller;

import com.expensetracker.notification.dto.NotificationRequest;
import com.expensetracker.notification.model.Notification;
import com.expensetracker.notification.service.NotificationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notifications")
@CrossOrigin(origins = "*", maxAge = 3600)
public class NotificationController {

    private final NotificationService service;

    public NotificationController(NotificationService service) {
        this.service = service;
    }

    // ➤ Health Check
    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("Notification Service is running");
    }

    @PostMapping
    public Notification create(@RequestBody NotificationRequest request) {

        Notification n = new Notification();
        n.setUserId(request.getUserId());
        n.setTitle(request.getTitle());
        n.setMessage(request.getMessage());
        n.setType(request.getType());

        return service.save(n);
    }

    @GetMapping("/{userId}")
    public List<Notification> getUserNotifications(@PathVariable Long userId) {
        return service.getUserNotifications(userId);
    }

    @PatchMapping("/{id}/read")
    public void markAsRead(@PathVariable Long id) {
        service.markAsRead(id);
    }

    @GetMapping("/{userId}/unread")
    public List<Notification> getUnread(@PathVariable Long userId) {
        return service.getUserNotifications(userId)
                .stream()
                .filter(n -> !n.isReadStatus())
                .toList();
    }

}
