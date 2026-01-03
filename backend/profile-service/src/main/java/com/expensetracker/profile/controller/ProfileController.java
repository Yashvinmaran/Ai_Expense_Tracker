
package com.expensetracker.profile.controller;

import com.expensetracker.profile.dto.*;
import com.expensetracker.profile.service.ProfileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@Validated
@RestController
@RequestMapping("/api/profiles")
@Tag(name = "Profile API", description = "User profile operations")
public class ProfileController {

    private final ProfileService service;

    public ProfileController(ProfileService service) {
        this.service = service;
    }

    // ➤ Health Check
    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("Profile Service is running");
    }

    @GetMapping("/{userId}")
    @Operation(summary = "Get profile by userId")
    public ResponseEntity<ProfileResponse> getProfile(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getProfileByUserId(userId));
    }

    @PutMapping("/{userId}")
    @Operation(summary = "Update profile fields")
    public ResponseEntity<ProfileResponse> updateProfile(
            @PathVariable Long userId,
            @Valid @RequestBody ProfileUpdateRequest request) {
        return ResponseEntity.ok(service.updateProfile(userId, request));
    }

    @PostMapping(value = "/{userId}/picture", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "Upload profile picture (multipart file)")
    public ResponseEntity<UploadResponse> uploadPicture(
            @PathVariable Long userId,
            @RequestPart("file") MultipartFile file) {
        return ResponseEntity.ok(service.uploadProfilePicture(userId, file));
    }

    @PutMapping("/{userId}/theme")
    @Operation(summary = "Save theme preference")
    public ResponseEntity<ProfileResponse> setTheme(
            @PathVariable Long userId,
            @Valid @RequestBody ThemePreferenceDto theme) {
        return ResponseEntity.ok(service.saveThemePreference(userId, theme));
    }

    @PutMapping("/{userId}/budget")
    @Operation(summary = "Save monthly budget")
    public ResponseEntity<ProfileResponse> setBudget(
            @PathVariable Long userId,
            @Valid @RequestBody BudgetDto budget) {
        return ResponseEntity.ok(service.saveMonthlyBudget(userId, budget));
    }

    @PutMapping("/{userId}/notifications")
    @Operation(summary = "Save notification settings")
    public ResponseEntity<ProfileResponse> setNotifications(
            @PathVariable Long userId,
            @Valid @RequestBody NotificationSettingsDto settings) {
        return ResponseEntity.ok(service.saveNotificationSettings(userId, settings));
    }
}
