
package com.expensetracker.profile.service.impl;

import com.expensetracker.profile.dto.*;
import com.expensetracker.profile.entity.Profile;

import com.expensetracker.profile.exception.ResourceNotFoundException;
import com.expensetracker.profile.repository.ProfileRepository;
import com.expensetracker.profile.service.ProfileService;
import com.expensetracker.profile.service.storage.StorageService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.Optional;

@Service
@Transactional
public class ProfileServiceImpl implements ProfileService {

    private final ProfileRepository profileRepository;
    private final StorageService storageService;

    public ProfileServiceImpl(ProfileRepository profileRepository,
                              StorageService storageService) {
        this.profileRepository = profileRepository;
        this.storageService = storageService;
    }

    @Override
    public ProfileResponse getProfileByUserId(Long userId) {
        Profile profile = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found for userId: " + userId));
        return mapToDto(profile);
    }

    @Override
    public ProfileResponse updateProfile(Long userId, ProfileUpdateRequest request) {
        Profile profile = profileRepository.findByUserId(userId)
                .orElseGet(() -> createBaseProfile(userId));

        if (request.getName() != null) profile.setName(request.getName());
        if (request.getEmail() != null) profile.setEmail(request.getEmail());
        if (request.getBio() != null) profile.setBio(request.getBio());
        if (request.getPictureUrl() != null) profile.setPictureUrl(request.getPictureUrl());

        Profile saved = profileRepository.save(profile);
        return mapToDto(saved);
    }

    @Override
    public UploadResponse uploadProfilePicture(Long userId, MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }
        Profile profile = profileRepository.findByUserId(userId)
                .orElseGet(() -> createBaseProfile(userId));

        // store and get URL
        String url = storageService.store(file, userId);

        profile.setPictureUrl(url);
        profileRepository.save(profile);

        return UploadResponse.builder()
                .pictureUrl(url)
                .message("Upload successful")
                .build();
    }

    @Override
    public ProfileResponse saveThemePreference(Long userId, ThemePreferenceDto themeDto) {
        Profile profile = profileRepository.findByUserId(userId)
                .orElseGet(() -> createBaseProfile(userId));
        profile.setTheme(themeDto.getTheme());
        return mapToDto(profileRepository.save(profile));
    }

    @Override
    public ProfileResponse saveMonthlyBudget(Long userId, BudgetDto budgetDto) {
        Profile profile = profileRepository.findByUserId(userId)
                .orElseGet(() -> createBaseProfile(userId));
        profile.setMonthlyBudget(budgetDto.getMonthlyBudget());
        return mapToDto(profileRepository.save(profile));
    }

    @Override
    public ProfileResponse saveNotificationSettings(Long userId, NotificationSettingsDto settingsDto) {
        Profile profile = profileRepository.findByUserId(userId)
                .orElseGet(() -> createBaseProfile(userId));
        profile.setNotificationsEnabled(settingsDto.getNotificationsEnabled());
        return mapToDto(profileRepository.save(profile));
    }

    // helpers
    private Profile createBaseProfile(Long userId) {
        Profile p = Profile.builder()
                .userId(userId)
                .name(null)
                .email(null)
                .bio(null)
                .pictureUrl(null)
                .theme("light")
                .monthlyBudget(BigDecimal.ZERO)
                .notificationsEnabled(true)
                .build();
        return profileRepository.save(p);
    }

    private ProfileResponse mapToDto(Profile p) {
        return ProfileResponse.builder()
                .id(p.getId())
                .userId(p.getUserId())
                .name(p.getName())
                .email(p.getEmail())
                .bio(p.getBio())
                .pictureUrl(p.getPictureUrl())
                .theme(p.getTheme())
                .monthlyBudget(p.getMonthlyBudget())
                .notificationsEnabled(p.getNotificationsEnabled())
                .createdAt(p.getCreatedAt())
                .updatedAt(p.getUpdatedAt())
                .build();
    }
}
