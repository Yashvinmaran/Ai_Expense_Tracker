import { unifiedApi } from './unifiedApi'

export const profileService = {
  // Get user profile by userId
  getProfile: async (userId) => {
    try {
      console.log(`👤 Fetching profile for user ${userId}...`)
      
      const response = await unifiedApi.getProfile(userId)
      
      if (response.success) {
        console.log('✅ Profile retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Profile retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get profile')
      }
    } catch (error) {
      console.error('❌ Get profile failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get profile'
      }
    }
  },

  // Get current user profile (uses authenticated user)
  getCurrentProfile: async () => {
    try {
      console.log('👤 Fetching current user profile...')
      
      const response = await unifiedApi.getCurrentProfile()
      
      if (response.success) {
        console.log('✅ Current profile retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Current profile retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get current profile')
      }
    } catch (error) {
      console.error('❌ Get current profile failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get current profile'
      }
    }
  },

  // Update profile fields
  updateProfile: async (userId, profileData) => {
    try {
      console.log(`🔄 Updating profile for user ${userId}...`)
      
      const response = await unifiedApi.updateProfile(userId, profileData)
      
      if (response.success) {
        console.log('✅ Profile updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'Profile updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update profile')
      }
    } catch (error) {
      console.error('❌ Update profile failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update profile'
      }
    }
  },

  // Upload profile picture
  uploadProfilePicture: async (userId, file, onProgress) => {
    try {
      console.log(`📸 Uploading profile picture for user ${userId}...`)
      
      const response = await unifiedApi.uploadProfilePicture(userId, file, onProgress)
      
      if (response.success) {
        console.log('✅ Profile picture uploaded successfully')
        return {
          success: true,
          data: response.data,
          message: 'Profile picture uploaded successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to upload profile picture')
      }
    } catch (error) {
      console.error('❌ Upload profile picture failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to upload profile picture'
      }
    }
  },

  // Delete profile picture
  deleteProfilePicture: async (userId) => {
    try {
      console.log(`🗑️ Deleting profile picture for user ${userId}...`)
      
      const response = await unifiedApi.deleteProfilePicture(userId)
      
      if (response.success) {
        console.log('✅ Profile picture deleted successfully')
        return {
          success: true,
          data: response.data,
          message: 'Profile picture deleted successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to delete profile picture')
      }
    } catch (error) {
      console.error('❌ Delete profile picture failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to delete profile picture'
      }
    }
  },

  // Update theme preference
  updateTheme: async (userId, theme) => {
    try {
      console.log(`🎨 Updating theme for user ${userId}...`)
      
      // Validate theme value
      const validThemes = ['dark', 'neon', 'light', 'auto']
      if (!validThemes.includes(theme)) {
        throw new Error(`Invalid theme. Must be one of: ${validThemes.join(', ')}`)
      }
      
      const response = await unifiedApi.updateTheme(userId, theme)
      
      if (response.success) {
        console.log('✅ Theme updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'Theme updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update theme')
      }
    } catch (error) {
      console.error('❌ Update theme failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update theme'
      }
    }
  },

  // Update user preferences
  updateUserPreferences: async (userId, preferences) => {
    try {
      console.log(`⚙️ Updating user preferences for ${userId}...`)
      
      const response = await unifiedApi.updateUserPreferences(userId, preferences)
      
      if (response.success) {
        console.log('✅ User preferences updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'User preferences updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update user preferences')
      }
    } catch (error) {
      console.error('❌ Update user preferences failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update user preferences'
      }
    }
  },

  // Get user settings
  getUserSettings: async (userId) => {
    try {
      console.log(`⚙️ Fetching user settings for ${userId}...`)
      
      const response = await unifiedApi.getUserSettings(userId)
      
      if (response.success) {
        console.log('✅ User settings retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'User settings retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get user settings')
      }
    } catch (error) {
      console.error('❌ Get user settings failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get user settings'
      }
    }
  },

  // Update user settings
  updateUserSettings: async (userId, settings) => {
    try {
      console.log(`⚙️ Updating user settings for ${userId}...`)
      
      const response = await unifiedApi.updateUserSettings(userId, settings)
      
      if (response.success) {
        console.log('✅ User settings updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'User settings updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update user settings')
      }
    } catch (error) {
      console.error('❌ Update user settings failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update user settings'
      }
    }
  },

  // Delete user account
  deleteAccount: async (userId, password) => {
    try {
      console.log(`🗑️ Deleting user account for ${userId}...`)
      
      const response = await unifiedApi.deleteAccount(userId, password)
      
      if (response.success) {
        console.log('✅ Account deleted successfully')
        return {
          success: true,
          data: response.data,
          message: 'Account deleted successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to delete account')
      }
    } catch (error) {
      console.error('❌ Delete account failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to delete account'
      }
    }
  },

  // Export user data
  exportUserData: async (userId, format = 'json') => {
    try {
      console.log(`📊 Exporting user data for ${userId} in ${format} format...`)
      
      const response = await unifiedApi.exportUserData(userId, format)
      
      if (response.success) {
        console.log('✅ User data exported successfully')
        return {
          success: true,
          data: response.data,
          message: 'User data exported successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to export user data')
      }
    } catch (error) {
      console.error('❌ Export user data failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to export user data'
      }
    }
  },

  // Verify email address
  verifyEmail: async (userId, verificationCode) => {
    try {
      console.log(`📧 Verifying email for user ${userId}...`)
      
      const response = await unifiedApi.verifyEmail(userId, verificationCode)
      
      if (response.success) {
        console.log('✅ Email verified successfully')
        return {
          success: true,
          data: response.data,
          message: 'Email verified successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to verify email')
      }
    } catch (error) {
      console.error('❌ Email verification failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to verify email'
      }
    }
  },

  // Resend verification email
  resendVerificationEmail: async (userId) => {
    try {
      console.log(`📧 Resending verification email for user ${userId}...`)
      
      const response = await unifiedApi.resendVerificationEmail(userId)
      
      if (response.success) {
        console.log('✅ Verification email sent successfully')
        return {
          success: true,
          data: response.data,
          message: 'Verification email sent successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to resend verification email')
      }
    } catch (error) {
      console.error('❌ Resend verification email failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to resend verification email'
      }
    }
  },

  // Change password
  changePassword: async (userId, passwordData) => {
    try {
      console.log(`🔑 Changing password for user ${userId}...`)
      
      const response = await unifiedApi.changePassword(userId, passwordData)
      
      if (response.success) {
        console.log('✅ Password changed successfully')
        return {
          success: true,
          data: response.data,
          message: 'Password changed successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to change password')
      }
    } catch (error) {
      console.error('❌ Change password failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to change password'
      }
    }
  },

  // Get user activity
  getUserActivity: async (userId, filters = {}) => {
    try {
      console.log(`📊 Fetching user activity for ${userId}...`)
      
      const response = await unifiedApi.getUserActivity(userId, filters)
      
      if (response.success) {
        console.log('✅ User activity retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'User activity retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get user activity')
      }
    } catch (error) {
      console.error('❌ Get user activity failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get user activity'
      }
    }
  },

  // Update privacy settings
  updatePrivacySettings: async (userId, privacySettings) => {
    try {
      console.log(`🔒 Updating privacy settings for user ${userId}...`)
      
      const response = await unifiedApi.updatePrivacySettings(userId, privacySettings)
      
      if (response.success) {
        console.log('✅ Privacy settings updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'Privacy settings updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update privacy settings')
      }
    } catch (error) {
      console.error('❌ Update privacy settings failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update privacy settings'
      }
    }
  },

  // Get available themes
  getAvailableThemes: () => {
    return [
      { value: 'dark', label: 'Dark Theme', description: 'Dark mode with luxury aesthetics' },
      { value: 'neon', label: 'Neon Theme', description: 'Glowing neon accents on dark background' },
      { value: 'light', label: 'Light Theme', description: 'Clean light mode interface' },
      { value: 'auto', label: 'Auto', description: 'Follow system preference' },
    ]
  },

  // Get available languages
  getAvailableLanguages: () => {
    return [
      { value: 'en', label: 'English', flag: '🇺🇸' },
      { value: 'es', label: 'Español', flag: '🇪🇸' },
      { value: 'fr', label: 'Français', flag: '🇫🇷' },
      { value: 'de', label: 'Deutsch', flag: '🇩🇪' },
      { value: 'it', label: 'Italiano', flag: '🇮🇹' },
      { value: 'pt', label: 'Português', flag: '🇵🇹' },
      { value: 'zh', label: '中文', flag: '🇨🇳' },
      { value: 'ja', label: '日本語', flag: '🇯🇵' },
    ]
  },

  // Get available currencies
  getAvailableCurrencies: () => {
    return [
      { value: 'USD', label: 'US Dollar', symbol: '$', locale: 'en-US' },
      { value: 'EUR', label: 'Euro', symbol: '€', locale: 'de-DE' },
      { value: 'GBP', label: 'British Pound', symbol: '£', locale: 'en-GB' },
      { value: 'JPY', label: 'Japanese Yen', symbol: '¥', locale: 'ja-JP' },
      { value: 'CAD', label: 'Canadian Dollar', symbol: 'C$', locale: 'en-CA' },
      { value: 'AUD', label: 'Australian Dollar', symbol: 'A$', locale: 'en-AU' },
      { value: 'INR', label: 'Indian Rupee', symbol: '₹', locale: 'en-IN' },
    ]
  },

  // Format profile data for display
  formatProfile: (profile) => {
    return {
      id: profile.id,
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      fullName: `${profile.firstName || ''} ${profile.lastName || ''}`.trim(),
      email: profile.email,
      phone: profile.phone || '',
      bio: profile.bio || '',
      avatar: profile.avatarUrl,
      theme: profile.theme || 'dark',
      preferences: profile.preferences || {},
      settings: profile.settings || {},
      createdAt: profile.createdAt,
      lastLogin: profile.lastLogin,
      isEmailVerified: profile.emailVerified || false,
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await unifiedApi.get('profile', '/actuator/health')
      
      return {
        success: response.success,
        data: response.data || { status: 'UP' },
        status: response.data?.status || 'UP'
      }
    } catch (error) {
      console.error('❌ Profile service health check failed:', error)
      return {
        success: false,
        error: error.message,
        status: 'DOWN'
      }
    }
  }
}

