import axios from 'axios'
import { toast } from '../hooks/useToast'


const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'
const TIMEOUT = 15000


const SERVICE_ENDPOINTS = {
  auth: '/api/auth',
  expense: '/api/expenses',
  budget: '/api/budgets',
  profile: '/api/profiles',
  analytics: '/api/analytics',
  ai: '/api/ai',
  notification: '/api/notifications', 
  gateway: '/api'
}

const createApiClient = (baseURL, serviceName) => {
  const client = axios.create({
    baseURL,
    timeout: TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  })

  client.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      
      // Add request timestamp for debugging
      config.metadata = { startTime: new Date() }
      console.log(`🚀 API Request: ${serviceName} ${config.method?.toUpperCase()} ${config.url}`)
      
      return config
    },
    (error) => {
      console.error(`❌ API Request Error: ${serviceName}`, error)
      return Promise.reject(error)
    }
  )

  // Response interceptor for error handling and logging
  client.interceptors.response.use(
    (response) => {
      const duration = new Date() - response.config.metadata.startTime
      console.log(`✅ API Response: ${serviceName} ${response.config.method?.toUpperCase()} ${response.config.url} (${duration}ms)`)
      
      return response
    },
    async (error) => {
      const duration = error.config?.metadata ? new Date() - error.config.metadata.startTime : 0
      
      // Log error details
      console.error(`❌ API Error: ${serviceName} ${error.config?.method?.toUpperCase()} ${error.config?.url} (${duration}ms)`, {
        status: error.response?.status,
        message: error.message,
        data: error.response?.data
      })

      // Handle specific error types
      if (error.response?.status === 401) {
        // Check if we're already trying to refresh to prevent infinite loop
        if (error.config._retry) {
          // Refresh already attempted, clear tokens and redirect
          console.warn('🔐 Token refresh failed - clearing tokens and redirecting to login')
          toast.error('Your session has expired. Please log in again.', {
            title: 'Session Expired'
          })
          localStorage.removeItem('token')
          localStorage.removeItem('refreshToken')
          
          // Only redirect if not already on login page
          if (!window.location.pathname.includes('/login')) {
            window.location.href = '/login'
          }
          return Promise.reject(error)
        }

        // Try to refresh the token
        console.log('🔄 Token expired, attempting refresh...')
        error.config._retry = true
        
        try {
          const refreshToken = localStorage.getItem('refreshToken')
          // Get username from current token
          const token = localStorage.getItem('token')
          let username = ''
          if (token) {
            try {
              const payload = JSON.parse(atob(token.split('.')[1]))
              username = payload.sub || payload.username
            } catch (e) {
              console.warn('Could not parse token for username')
            }
          }
          
          const refreshResponse = await axios.post(
            `${API_BASE_URL}${SERVICE_ENDPOINTS.auth}/refresh`,
            { refreshToken, username }
          )
            
            if (refreshResponse.data.token) {
              // Store new tokens
              localStorage.setItem('token', refreshResponse.data.token)
              if (refreshResponse.data.refreshToken) {
                localStorage.setItem('refreshToken', refreshResponse.data.refreshToken)
              }
              
              // Update the authorization header
              error.config.headers.Authorization = `Bearer ${refreshResponse.data.token}`
              
              console.log('✅ Token refreshed successfully')
              return client(error.config)
            }
          }
        } catch (refreshError) {
          console.error('❌ Token refresh failed:', refreshError)
        }
        
        // Refresh failed, clear tokens and redirect
        console.warn('🔐 Token refresh failed or no refresh token - clearing tokens')
        toast.error('Your session has expired. Please log in again.', {
          title: 'Session Expired'
        })
        localStorage.removeItem('token')
        localStorage.removeItem('refreshToken')
        
        // Only redirect if not already on login page
        if (!window.location.pathname.includes('/login')) {
          window.location.href = '/login'
        }
      } else if (error.response?.status >= 500) {
        // Server error
        console.error('🚨 Server Error:', error.response?.data || error.message)
        toast.error('Server is temporarily unavailable. Please try again later.', {
          title: 'Server Error',
          duration: 6000
        })
      } else if (error.code === 'NETWORK_ERROR' || !error.response) {
        // Network error
        console.error('🌐 Network Error:', 'Unable to connect to the server. Please check your internet connection.')
        toast.error('Unable to connect to the server. Please check your internet connection.', {
          title: 'Network Error',
          duration: 5000
        })
      }

      return Promise.reject(error)
    }
  )

  return client
}

// Create individual service clients
const apiClients = {
  auth: createApiClient(`${API_BASE_URL}${SERVICE_ENDPOINTS.auth}`, 'Auth'),
  expense: createApiClient(`${API_BASE_URL}${SERVICE_ENDPOINTS.expense}`, 'Expense'),
  budget: createApiClient(`${API_BASE_URL}${SERVICE_ENDPOINTS.budget}`, 'Budget'),
  profile: createApiClient(`${API_BASE_URL}${SERVICE_ENDPOINTS.profile}`, 'Profile'),
  analytics: createApiClient(`${API_BASE_URL}${SERVICE_ENDPOINTS.analytics}`, 'Analytics'),
  ai: createApiClient(`${API_BASE_URL}${SERVICE_ENDPOINTS.ai}`, 'AI'),
  notification: createApiClient(`${API_BASE_URL}${SERVICE_ENDPOINTS.notification}`, 'Notification'),
  gateway: createApiClient(`${API_BASE_URL}${SERVICE_ENDPOINTS.gateway}`, 'Gateway')
}

// ========================================
// API Response Handler
// ========================================

class ApiResponse {
  constructor(success, data = null, error = null, message = '') {
    this.success = success
    this.data = data
    this.error = error
    this.message = message
    this.timestamp = new Date().toISOString()
  }

  static success(data, message = '') {
    return new ApiResponse(true, data, null, message)
  }

  static error(error, message = '') {
    return new ApiResponse(false, null, error, message)
  }
}


class UnifiedApiService {
  constructor() {
    this.clients = apiClients
    this.endpoints = SERVICE_ENDPOINTS
    this.healthStatus = new Map()
    this.requestCount = 0
    this.errorCount = 0
    this.startTime = Date.now()
  }

  async get(service, endpoint, config = {}) {
    try {
      this.requestCount++
      const response = await this.clients[service].get(endpoint, config)
      return ApiResponse.success(response.data, 'GET request successful')
    } catch (error) {
      this.errorCount++
      return ApiResponse.error(error.response?.data || error.message, 'GET request failed')
    }
  }

  
  async post(service, endpoint, data = {}, config = {}) {
    try {
      this.requestCount++
      const response = await this.clients[service].post(endpoint, data, config)
      return ApiResponse.success(response.data, 'POST request successful')
    } catch (error) {
      this.errorCount++
      return ApiResponse.error(error.response?.data || error.message, 'POST request failed')
    }
  }

  async put(service, endpoint, data = {}, config = {}) {
    try {
      this.requestCount++
      const response = await this.clients[service].put(endpoint, data, config)
      return ApiResponse.success(response.data, 'PUT request successful')
    } catch (error) {
      this.errorCount++
      return ApiResponse.error(error.response?.data || error.message, 'PUT request failed')
    }
  }

  async patch(service, endpoint, data = {}, config = {}) {
    try {
      this.requestCount++
      const response = await this.clients[service].patch(endpoint, data, config)
      return ApiResponse.success(response.data, 'PATCH request successful')
    } catch (error) {
      this.errorCount++
      return ApiResponse.error(error.response?.data || error.message, 'PATCH request failed')
    }
  }


  async delete(service, endpoint, config = {}) {
    try {
      this.requestCount++
      const response = await this.clients[service].delete(endpoint, config)
      return ApiResponse.success(response.data, 'DELETE request successful')
    } catch (error) {
      this.errorCount++
      return ApiResponse.error(error.response?.data || error.message, 'DELETE request failed')
    }
  }

  async upload(service, endpoint, formData, config = {}) {
    try {
      this.requestCount++
      const response = await this.clients[service].post(endpoint, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        ...config,
      })
      return ApiResponse.success(response.data, 'Upload successful')
    } catch (error) {
      this.errorCount++
      return ApiResponse.error(error.response?.data || error.message, 'Upload failed')
    }
  }


  async login(credentials) {
    return this.post('auth', '/login', credentials)
  }

  async register(userData) {
    return this.post('auth', '/register', userData)
  }

  async logout() {
    return this.post('auth', '/logout')
  }

  async refreshToken() {
    const refreshToken = localStorage.getItem('refreshToken')
    // Get username from current user or token
    const token = localStorage.getItem('token')
    let username = ''
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        username = payload.sub || payload.username
      } catch (e) {
        console.warn('Could not parse token for username')
      }
    }
    return this.post('auth', '/refresh', { refreshToken, username })
  }

  async validateToken() {
    return this.get('auth', '/validate')
  }

  async getCurrentUser() {
    return this.get('auth', '/profile')
  }

  async forgotPassword(email) {
    return this.post('auth', '/forgot-password', { email })
  }

  async resetPassword(token, newPassword) {
    return this.post('auth', '/reset-password', { token, newPassword })
  }

  async changePassword(currentPassword, newPassword) {
    return this.post('auth', '/change-password', { currentPassword, newPassword })
  }



  // ---------- Expense endpoints (use base /api/expenses, don't repeat "expenses") ----------
  async getExpenses(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.get('expense', `${queryString ? `/?${queryString}` : '/'}`)
  }

  async getExpense(expenseId) {
    return this.get('expense', `/${expenseId}`)
  }

  async createExpense(expenseData) {
    return this.post('expense', '/', expenseData)
  }

  async updateExpense(expenseId, expenseData) {
    return this.put('expense', `/${expenseId}`, expenseData)
  }

  async deleteExpense(expenseId) {
    return this.delete('expense', `/${expenseId}`)
  }

  // categories & wallets remain relative to /api/expenses
  async getCategories() {
    return this.get('expense', '/categories')
  }

  async getWallets() {
    return this.get('expense', '/wallets')
  }

  async createCategory(categoryData) {
    return this.post('expense', '/categories', categoryData)
  }

  async updateCategory(categoryId, categoryData) {
    return this.put('expense', `/categories/${categoryId}`, categoryData)
  }

  async deleteCategory(categoryId) {
    return this.delete('expense', `/categories/${categoryId}`)
  }

  // ---------- Budget endpoints (use base /api/budgets, don't repeat "budgets") ----------
  async getBudgets(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.get('budget', `${queryString ? `/?${queryString}` : '/'}`)
  }

  async getBudget(budgetId) {
    return this.get('budget', `/${budgetId}`)
  }

  async createBudget(budgetData) {
    return this.post('budget', '/', budgetData)
  }

  async updateBudget(budgetId, budgetData) {
    return this.put('budget', `/${budgetId}`, budgetData)
  }

  async deleteBudget(budgetId) {
    return this.delete('budget', `/${budgetId}`)
  }

  async getBudgetProgress(budgetId) {
    return this.get('budget', `/${budgetId}/progress`)
  }

  async getBudgetAnalytics(budgetId, options = {}) {
    const queryString = new URLSearchParams(options).toString()
    return this.get('budget', `/${budgetId}/analytics${queryString ? `?${queryString}` : ''}`)
  }



  async getProfile(userId) {
    return this.get('profile', `/users/${userId}`)
  }

  async updateProfile(userId, profileData) {
    return this.put('profile', `/users/${userId}`, profileData)
  }

  async uploadProfilePicture(userId, imageFile) {
    const formData = new FormData()
    formData.append('image', imageFile)
    return this.upload('profile', `/users/${userId}/picture`, formData)
  }

  async getUserSettings(userId) {
    return this.get('profile', `/users/${userId}/settings`)
  }

  async updateUserSettings(userId, settings) {
    return this.put('profile', `/users/${userId}/settings`, settings)
  }

  async updateTheme(userId, theme) {
    return this.patch('profile', `/users/${userId}/theme`, { theme })
  }



  async getMonthlyReport(parameters = {}) {
    const queryString = new URLSearchParams(parameters).toString()
    return this.get('analytics', `/reports/monthly${queryString ? `?${queryString}` : ''}`)
  }

  async getSpendingTrends(parameters = {}) {
    const queryString = new URLSearchParams(parameters).toString()
    return this.get('analytics', `/trends${queryString ? `?${queryString}` : ''}`)
  }

  async getCategoryBreakdown(parameters = {}) {
    const queryString = new URLSearchParams(parameters).toString()
    return this.get('analytics', `/breakdown${queryString ? `?${queryString}` : ''}`)
  }

  async getSpendingInsights(parameters = {}) {
    const queryString = new URLSearchParams(parameters).toString()
    return this.get('analytics', `/insights${queryString ? `?${queryString}` : ''}`)
  }

  async getComparativeAnalysis(parameters = {}) {
    const queryString = new URLSearchParams(parameters).toString()
    return this.get('analytics', `/comparative${queryString ? `?${queryString}` : ''}`)
  }

  async getSpendingForecast(parameters = {}) {
    const queryString = new URLSearchParams(parameters).toString()
    return this.get('analytics', `/forecast${queryString ? `?${queryString}` : ''}`)
  }



  async categorizeExpense(expenseData) {
    return this.post('ai', '/categorize', expenseData)
  }

  async autoCategorizeExpense(expenseData) {
    return this.post('ai', '/auto-categorize', expenseData)
  }

  async batchCategorizeExpenses(expenses) {
    return this.post('ai', '/batch-categorize', { expenses })
  }

  async generateSpendingTips(parameters = {}) {
    const queryString = new URLSearchParams(parameters).toString()
    return this.get('ai', `/tips${queryString ? `?${queryString}` : ''}`)
  }

  async generateAITips(parameters = {}) {
    return this.post('ai', '/ai-tips', parameters)
  }

  async generateSpendingForecast(parameters = {}) {
    const queryString = new URLSearchParams(parameters).toString()
    return this.get('ai', `/forecast${queryString ? `?${queryString}` : ''}`)
  }

  async getSpendingForecast(parameters = {}) {
    return this.post('ai', '/spending-forecast', parameters)
  }

  async detectSpendingAnomalies(parameters = {}) {
    const queryString = new URLSearchParams(parameters).toString()
    return this.get('ai', `/anomalies${queryString ? `?${queryString}` : ''}`)
  }

  async getAIInsights(parameters = {}) {
    const queryString = new URLSearchParams(parameters).toString()
    return this.get('ai', `/insights${queryString ? `?${queryString}` : ''}`)
  }

  // ---------- Rename AI duplicate method to avoid collision ----------
  async aiGetSpendingInsights(parameters = {}) {
    return this.post('ai', '/spending-insights', parameters)
  }

  async getSpendingPredictions(parameters = {}) {
    return this.post('ai', '/spending-predictions', parameters)
  }

  async getBudgetRecommendations(parameters = {}) {
    return this.post('ai', '/budget-recommendations', parameters)
  }

  async chatWithAI(parameters = {}) {
    return this.post('ai', '/chat', parameters)
  }

  async getConversationHistory(parameters = {}) {
    return this.post('ai', '/conversation-history', parameters)
  }

  async analyzeSpendingPatterns(parameters = {}) {
    return this.post('ai', '/spending-patterns', parameters)
  }

  async getCostSavingSuggestions(parameters = {}) {
    return this.post('ai', '/cost-saving-suggestions', parameters)
  }

  async getFinancialHealthScore(parameters = {}) {
    return this.post('ai', '/financial-health-score', parameters)
  }

  async getAICapabilities() {
    return this.get('ai', '/capabilities')
  }

  async exportAIInsights(parameters = {}) {
    return this.post('ai', '/export-insights', parameters)
  }



  async updateAnalytics(parameters = {}) {
    return this.post('analytics', '/update', parameters)
  }

  async getAnalyticsDataStatus(userId) {
    return this.get('analytics', `/data-status/${userId}`)
  }

  async getAnalyticsCapabilities() {
    return this.get('analytics', '/capabilities')
  }



  async deleteProfilePicture(userId) {
    return this.delete('profile', `/users/${userId}/picture`)
  }

  async updateUserPreferences(userId, preferences) {
    return this.put('profile', `/users/${userId}/preferences`, preferences)
  }

  async deleteAccount(userId, password) {
    return this.delete('profile', `/users/${userId}`, { data: { password } })
  }

  async exportUserData(userId, format = 'json') {
    return this.get('profile', `/users/${userId}/export?format=${format}`)
  }

  async verifyEmail(userId, verificationCode) {
    return this.post('profile', `/users/${userId}/verify-email`, { verificationCode })
  }

  async resendVerificationEmail(userId) {
    return this.post('profile', `/users/${userId}/resend-verification`)
  }

  async changePassword(userId, passwordData) {
    return this.post('profile', `/users/${userId}/change-password`, passwordData)
  }

  async getUserActivity(userId, filters = {}) {
    const queryString = new URLSearchParams(filters).toString()
    return this.get('profile', `/users/${userId}/activity${queryString ? `?${queryString}` : ''}`)
  }

  async updatePrivacySettings(userId, privacySettings) {
    return this.put('profile', `/users/${userId}/privacy`, privacySettings)
  }



  async verifyEmail(userId, verificationCode) {
    return this.post('auth', '/verify-email', { userId, verificationCode })
  }

  async resendVerificationEmail(userId) {
    return this.post('auth', '/resend-verification', { userId })
  }

  async getUserSessions() {
    return this.get('auth', '/sessions')
  }

  async revokeSession(sessionId) {
    return this.delete('auth', `/sessions/${sessionId}`)
  }

  async enable2FA() {
    return this.post('auth', '/2fa/enable')
  }

  async verify2FA(verificationCode) {
    return this.post('auth', '/2fa/verify', { verificationCode })
  }

  async disable2FA(verificationCode) {
    return this.post('auth', '/2fa/disable', { verificationCode })
  }



  async getCurrentProfile() {
    return this.get('auth', '/profile')
  }



  async getNotifications(filters = {}) {
    const queryString = new URLSearchParams(filters).toString()
    return this.get('notification', `${queryString ? `/?${queryString}` : '/'}`)
  }

  async getNotification(notificationId) {
    return this.get('notification', `/${notificationId}`)
  }

  async markAsRead(notificationId) {
    return this.patch('notification', `/${notificationId}/read`)
  }

  async markNotificationAsRead(notificationId) {
    return this.patch('notification', `/${notificationId}/read`)
  }

  async markAllAsRead() {
    return this.patch('notification', '/mark-all-read')
  }

  async markAllNotificationsAsRead() {
    return this.patch('notification', '/mark-all-read')
  }

  async deleteNotification(notificationId) {
    return this.delete('notification', `/${notificationId}`)
  }

  async archiveNotification(notificationId) {
    return this.patch('notification', `/${notificationId}/archive`)
  }

  async getPreferences() {
    return this.get('notification', '/preferences')
  }

  async getNotificationPreferences() {
    return this.get('notification', '/preferences')
  }

  async updatePreferences(preferences) {
    return this.put('notification', '/preferences', preferences)
  }

  async updateNotificationPreferences(preferences) {
    return this.put('notification', '/preferences', preferences)
  }

  async getEmailSettings() {
    return this.get('notification', '/email-settings')
  }

  async updateEmailSettings(emailSettings) {
    return this.put('notification', '/email-settings', emailSettings)
  }

  async getPushSettings() {
    return this.get('notification', '/push-settings')
  }

  async updatePushSettings(pushSettings) {
    return this.put('notification', '/push-settings', pushSettings)
  }

  async getBudgetAlertSettings() {
    return this.get('notification', '/budget-alerts')
  }

  async updateBudgetAlertSettings(alertSettings) {
    return this.put('notification', '/budget-alerts', alertSettings)
  }

  async sendTestNotification(testData) {
    return this.post('notification', '/test', testData)
  }

  async getNotificationStatistics(filters = {}) {
    const queryString = new URLSearchParams(filters).toString()
    return this.get('notification', `/statistics${queryString ? `?${queryString}` : ''}`)
  }

  async createNotification(notificationData) {
    return this.post('notification', '/', notificationData)
  }

  async markNotificationRead(notificationId) {
    return this.patch('notification', `/${notificationId}/read`)
  }

  async markAllNotificationsRead() {
    return this.patch('notification', '/mark-all-read')
  }



  async healthCheck() {
    // Map service names to their health check endpoints
    // The API Gateway routes /api/{service}/actuator/health to individual services
    const services = [
      { name: 'auth', path: '/auth/actuator/health' },
      { name: 'expense', path: '/expenses/actuator/health' },
      { name: 'budget', path: '/budgets/actuator/health' },
      { name: 'profile', path: '/profiles/actuator/health' },
      { name: 'analytics', path: '/analytics/actuator/health' },
      { name: 'ai', path: '/ai/actuator/health' },
      { name: 'notification', path: '/notifications/actuator/health' }
    ]
    
    // Use gateway client for health checks (single point of access)
    const healthPromises = services.map(async (service) => {
      try {
        const response = await this.clients.gateway.get(service.path)
        this.healthStatus.set(service.name, {
          healthy: response.data && (response.data.status === 'UP' || response.data === 'UP'),
          status: response.data?.status || response.data,
          data: response.data,
          timestamp: new Date()
        })
        return { service: service.name, healthy: true, status: response.data?.status || response.data }
      } catch (error) {
        this.healthStatus.set(service.name, {
          healthy: false,
          status: 'DOWN',
          error: error.message,
          timestamp: new Date()
        })
        return { service: service.name, healthy: false, status: 'DOWN', error: error.message }
      }
    })

    const results = await Promise.all(healthPromises)
    const healthyCount = results.filter(r => r.healthy).length
    const totalCount = results.length
    
    return {
      overallHealth: (healthyCount / totalCount) * 100,
      healthyServices: healthyCount,
      totalServices: totalCount,
      services: results,
      uptime: Date.now() - this.startTime
    }
  }



  getStatistics() {
    const uptime = Date.now() - this.startTime
    const successRate = this.requestCount > 0 ? ((this.requestCount - this.errorCount) / this.requestCount) * 100 : 100
    
    return {
      totalRequests: this.requestCount,
      errorCount: this.errorCount,
      successRate: Math.round(successRate * 100) / 100,
      uptime: Math.round(uptime / 1000),
      averageRequestsPerSecond: Math.round((this.requestCount / (uptime / 1000)) * 100) / 100
    }
  }

  resetStatistics() {
    this.requestCount = 0
    this.errorCount = 0
    this.startTime = Date.now()
  }




  isServiceHealthy(serviceName) {
    const status = this.healthStatus.get(serviceName)
    return status ? status.healthy : false
  }


  getServiceStatus(serviceName) {
    return this.healthStatus.get(serviceName)
  }


  getAllServiceStatuses() {
    return Object.fromEntries(this.healthStatus)
  }


  async testEndpoint(service, method, endpoint, data = null) {
    try {
      switch (method.toLowerCase()) {
        case 'get':
          return await this.get(service, endpoint)
        case 'post':
          return await this.post(service, endpoint, data)
        case 'put':
          return await this.put(service, endpoint, data)
        case 'patch':
          return await this.patch(service, endpoint, data)
        case 'delete':
          return await this.delete(service, endpoint)
        default:
          throw new Error(`Unsupported HTTP method: ${method}`)
      }
    } catch (error) {
      return ApiResponse.error(error.message, 'Endpoint test failed')
    }
  }
}



const unifiedApi = new UnifiedApiService()


export {
  unifiedApi,
  ApiResponse,
  apiClients,
  SERVICE_ENDPOINTS,
  createApiClient
}


export default unifiedApi


if (import.meta.env.DEV) {
  setTimeout(() => {
    unifiedApi.healthCheck().then((health) => {
      console.log('🚀 Unified API Service Initialized')
      console.log(`Health Status: ${health.overallHealth}% (${health.healthyServices}/${health.totalServices})`)
      console.log(`Statistics:`, unifiedApi.getStatistics())
    })
  }, 1000)
}
