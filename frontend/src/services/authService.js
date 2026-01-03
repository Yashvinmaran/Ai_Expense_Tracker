import { unifiedApi } from './unifiedApi'

export const authService = {
  // Login user
  login: async (usernameOrEmail, password) => {
    try {
      console.log('🔐 Attempting login...')
      
      const response = await unifiedApi.login({
        usernameOrEmail,
        password
      })
      
      if (response.success) {
        console.log('✅ Login successful')
        return {
          success: true,
          data: {
            accessToken: response.data.accessToken || response.data.token,
            refreshToken: response.data.refreshToken,
            user: response.data.user,
            expiresIn: response.data.expiresIn
          },
          message: 'Login successful'
        }
      } else {
        throw new Error(response.error || 'Login failed')
      }
    } catch (error) {
      console.error('❌ Login failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Login failed'
      }
    }
  },

  // Register new user
  register: async (userData) => {
    try {
      console.log('📝 Attempting registration...')
      
      const response = await unifiedApi.register({
        username: userData.username,
        email: userData.email,
        password: userData.password,
        confirmPassword: userData.confirmPassword,
        firstName: userData.firstName,
        lastName: userData.lastName
      })
      
      if (response.success) {
        console.log('✅ Registration successful')
        return {
          success: true,
          data: {
            message: response.data.message || 'Registration successful',
            userId: response.data.userId
          },
          message: 'Registration successful'
        }
      } else {
        throw new Error(response.error || 'Registration failed')
      }
    } catch (error) {
      console.error('❌ Registration failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Registration failed'
      }
    }
  },

  // Get current user profile
  getCurrentUser: async () => {
    try {
      console.log('👤 Getting current user...')
      
      const response = await unifiedApi.getCurrentUser()
      
      if (response.success) {
        console.log('✅ User profile retrieved')
        return {
          success: true,
          data: response.data,
          message: 'User profile retrieved'
        }
      } else {
        throw new Error(response.error || 'Failed to get user profile')
      }
    } catch (error) {
      console.error('❌ Get user profile failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get user profile'
      }
    }
  },

  // Logout user
  logout: async () => {
    try {
      console.log('🚪 Logging out...')
      
      const response = await unifiedApi.logout()
      
      // Clear local storage
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
      
      console.log('✅ Logout successful')
      return {
        success: true,
        data: { message: 'Logout successful' },
        message: 'Logout successful'
      }
    } catch (error) {
      console.error('❌ Logout failed:', error)
      // Still clear local storage even if API call fails
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
      return {
        success: false,
        error: error.message,
        message: 'Logout failed'
      }
    }
  },

  // Refresh token
  refreshToken: async () => {
    try {
      const refreshToken = localStorage.getItem('refreshToken')
      if (!refreshToken) {
        throw new Error('No refresh token available')
      }

      console.log('🔄 Refreshing token...')
      
      const response = await unifiedApi.refreshToken()
      
      if (response.success) {
        console.log('✅ Token refreshed')
        return {
          success: true,
          data: {
            accessToken: response.data.token,
            refreshToken: response.data.refreshToken,
            expiresIn: response.data.expiresIn
          },
          message: 'Token refreshed'
        }
      } else {
        throw new Error(response.error || 'Token refresh failed')
      }
    } catch (error) {
      console.error('❌ Token refresh failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Token refresh failed'
      }
    }
  },

  // Validate token
  validateToken: async () => {
    try {
      console.log('🔍 Validating token...')
      
      const response = await unifiedApi.validateToken()
      
      if (response.success) {
        console.log('✅ Token valid')
        return {
          success: true,
          data: response.data,
          message: 'Token valid'
        }
      } else {
        throw new Error(response.error || 'Token validation failed')
      }
    } catch (error) {
      console.error('❌ Token validation failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Token validation failed'
      }
    }
  },

  // Forgot password
  forgotPassword: async (email) => {
    try {
      console.log('🔑 Sending password reset request...')
      
      const response = await unifiedApi.forgotPassword(email)
      
      if (response.success) {
        console.log('✅ Password reset email sent')
        return {
          success: true,
          data: {
            message: response.data.message || 'Password reset email sent'
          },
          message: 'Password reset email sent'
        }
      } else {
        throw new Error(response.error || 'Password reset failed')
      }
    } catch (error) {
      console.error('❌ Password reset failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Password reset failed'
      }
    }
  },

  // Reset password
  resetPassword: async (token, newPassword) => {
    try {
      console.log('🔑 Resetting password...')
      
      const response = await unifiedApi.resetPassword(token, newPassword)
      
      if (response.success) {
        console.log('✅ Password reset successful')
        return {
          success: true,
          data: {
            message: response.data.message || 'Password reset successful'
          },
          message: 'Password reset successful'
        }
      } else {
        throw new Error(response.error || 'Password reset failed')
      }
    } catch (error) {
      console.error('❌ Password reset failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Password reset failed'
      }
    }
  },

  // Change password
  changePassword: async (currentPassword, newPassword) => {
    try {
      console.log('🔑 Changing password...')
      
      const response = await unifiedApi.changePassword(currentPassword, newPassword)
      
      if (response.success) {
        console.log('✅ Password changed successfully')
        return {
          success: true,
          data: {
            message: response.data.message || 'Password changed successfully'
          },
          message: 'Password changed successfully'
        }
      } else {
        throw new Error(response.error || 'Password change failed')
      }
    } catch (error) {
      console.error('❌ Password change failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Password change failed'
      }
    }
  },

  // Verify email
  verifyEmail: async (userId, verificationCode) => {
    try {
      console.log('📧 Verifying email...')
      
      const response = await unifiedApi.verifyEmail(userId, verificationCode)
      
      if (response.success) {
        console.log('✅ Email verified successfully')
        return {
          success: true,
          data: {
            message: response.data.message || 'Email verified successfully'
          },
          message: 'Email verified successfully'
        }
      } else {
        throw new Error(response.error || 'Email verification failed')
      }
    } catch (error) {
      console.error('❌ Email verification failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Email verification failed'
      }
    }
  },

  // Resend verification email
  resendVerificationEmail: async (userId) => {
    try {
      console.log('📧 Resending verification email...')
      
      const response = await unifiedApi.resendVerificationEmail(userId)
      
      if (response.success) {
        console.log('✅ Verification email sent successfully')
        return {
          success: true,
          data: {
            message: response.data.message || 'Verification email sent successfully'
          },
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

  // Get user activity
  getUserActivity: async (userId, filters = {}) => {
    try {
      console.log(`📊 Getting user activity for ${userId}...`)
      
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

  // Get user sessions
  getUserSessions: async () => {
    try {
      console.log('🔍 Getting user sessions...')
      
      const response = await unifiedApi.getUserSessions()
      
      if (response.success) {
        console.log('✅ User sessions retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'User sessions retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get user sessions')
      }
    } catch (error) {
      console.error('❌ Get user sessions failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get user sessions'
      }
    }
  },

  // Revoke session
  revokeSession: async (sessionId) => {
    try {
      console.log(`🔑 Revoking session ${sessionId}...`)
      
      const response = await unifiedApi.revokeSession(sessionId)
      
      if (response.success) {
        console.log('✅ Session revoked successfully')
        return {
          success: true,
          data: {
            message: response.data.message || 'Session revoked successfully'
          },
          message: 'Session revoked successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to revoke session')
      }
    } catch (error) {
      console.error('❌ Revoke session failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to revoke session'
      }
    }
  },

  // Enable 2FA
  enable2FA: async () => {
    try {
      console.log('🔐 Enabling 2FA...')
      
      const response = await unifiedApi.enable2FA()
      
      if (response.success) {
        console.log('✅ 2FA enabled successfully')
        return {
          success: true,
          data: response.data,
          message: '2FA enabled successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to enable 2FA')
      }
    } catch (error) {
      console.error('❌ Enable 2FA failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to enable 2FA'
      }
    }
  },

  // Verify 2FA
  verify2FA: async (verificationCode) => {
    try {
      console.log('🔐 Verifying 2FA...')
      
      const response = await unifiedApi.verify2FA(verificationCode)
      
      if (response.success) {
        console.log('✅ 2FA verified successfully')
        return {
          success: true,
          data: response.data,
          message: '2FA verified successfully'
        }
      } else {
        throw new Error(response.error || '2FA verification failed')
      }
    } catch (error) {
      console.error('❌ 2FA verification failed:', error)
      return {
        success: false,
        error: error.message,
        message: '2FA verification failed'
      }
    }
  },

  // Disable 2FA
  disable2FA: async (verificationCode) => {
    try {
      console.log('🔐 Disabling 2FA...')
      
      const response = await unifiedApi.disable2FA(verificationCode)
      
      if (response.success) {
        console.log('✅ 2FA disabled successfully')
        return {
          success: true,
          data: {
            message: response.data.message || '2FA disabled successfully'
          },
          message: '2FA disabled successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to disable 2FA')
      }
    } catch (error) {
      console.error('❌ Disable 2FA failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to disable 2FA'
      }
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await unifiedApi.get('auth', '/actuator/health')
      
      return {
        success: response.success,
        data: response.data || { status: 'UP' },
        status: response.data?.status || 'UP'
      }
    } catch (error) {
      console.error('❌ Auth service health check failed:', error)
      return {
        success: false,
        error: error.message,
        status: 'DOWN'
      }
    }
  },

  // Get refresh token from localStorage
  getRefreshToken: () => {
    return localStorage.getItem('refreshToken')
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token')
    return !!token
  },

  // Get current token
  getToken: () => {
    return localStorage.getItem('token')
  }
}


