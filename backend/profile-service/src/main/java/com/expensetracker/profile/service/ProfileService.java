
package com.expensetracker.profile.service;

import com.expensetracker.profile.dto.*;

import org.springframework.web.multipart.MultipartFile;

public interface ProfileService {

    ProfileResponse getProfileByUserId(Long userId);

    ProfileResponse updateProfile(Long userId, ProfileUpdateRequest request);

    UploadResponse uploadProfilePicture(Long userId, MultipartFile file);

    ProfileResponse saveThemePreference(Long userId, ThemePreferenceDto theme);

    ProfileResponse saveMonthlyBudget(Long userId, BudgetDto budget);

    ProfileResponse saveNotificationSettings(Long userId, NotificationSettingsDto settings);
}
