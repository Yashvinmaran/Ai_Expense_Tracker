export {
  API_CONFIG,
  SERVICE_URLS,
  apiClients,
  createApiClient,
  handleApiError,
  isNetworkError,
  isAuthError,
  isPermissionError,
  retryRequest,
  buildQueryString,
  extractPaginationInfo,
  apiGet,
  apiPost,
  apiPut,
  apiPatch,
  apiDelete,
  apiUpload,
} from './apiConfig.js'

// ========================================
// Individual Service Exports
// ========================================

// Authentication Service (Port 8081)
export { authService as authService } from './authService.js'

// Expense Service (Port 8082)
export { expenseService as expenseService } from './expenseService.js'

// Budget Service (Port 8083)
export { budgetService as budgetService } from './budgetService.js'

// Profile Service (Port 8084)
export { profileService as profileService } from './profileService.js'

// Analytics Service (Port 8085)
export { analyticsService as analyticsService } from './analyticsService.js'

// AI Service (Port 8086)
export { aiService as aiService } from './aiService.js'

// Notification Service (Port 8087)
export { notificationService as notificationService } from './notificationService.js'

// ========================================
// Unified Service Manager
// ========================================

/**
 * Unified service manager for AI Expense Tracker
 * Provides centralized access to all backend services
 */
class ServiceManager {
  constructor() {
    // Initialize all services
    this.auth = authService
    this.expense = expenseService
    this.budget = budgetService
    this.profile = profileService
    this.analytics = analyticsService
    this.ai = aiService
    this.notification = notificationService

    // Service status tracking
    this.serviceStatus = new Map()
    this.healthCheckInterval = null
  }

  /**
   * Initialize all services
   */
  async initialize() {
    console.log('🚀 Initializing AI Expense Tracker Services...')
    
    try {
      // Perform health checks for all services
      await this.performHealthCheck()
      
      // Setup service monitoring
      this.setupServiceMonitoring()
      
      console.log('✅ All services initialized successfully')
      return {
        success: true,
        services: Array.from(this.serviceStatus.keys()),
        healthyServices: this.getHealthyServices().length,
        totalServices: this.getAllServices().length,
      }
    } catch (error) {
      console.error('❌ Service initialization failed:', error)
      return {
        success: false,
        error: error.message,
      }
    }
  }

  /**
   * Perform health check on all services
   */
  async performHealthCheck() {
    const services = this.getAllServices()
    const healthPromises = services.map(async (service) => {
      try {
        const health = await service.healthCheck()
        this.serviceStatus.set(service.constructor.name, {
          healthy: health.success,
          lastCheck: new Date(),
          data: health.data,
          error: health.success ? null : health.error,
        })
        return {
          name: service.constructor.name,
          healthy: health.success,
          error: health.error,
        }
      } catch (error) {
        this.serviceStatus.set(service.constructor.name, {
          healthy: false,
          lastCheck: new Date(),
          data: null,
          error: error.message,
        })
        return {
          name: service.constructor.name,
          healthy: false,
          error: error.message,
        }
      }
    })

    return await Promise.all(healthPromises)
  }

  /**
   * Get all service instances
   */
  getAllServices() {
    return [
      this.auth,
      this.expense,
      this.budget,
      this.profile,
      this.analytics,
      this.ai,
      this.notification,
    ]
  }

  /**
   * Get healthy services
   */
  getHealthyServices() {
    return Array.from(this.serviceStatus.entries())
      .filter(([_, status]) => status.healthy)
      .map(([name, _]) => name)
  }

  /**
   * Get unhealthy services
   */
  getUnhealthyServices() {
    return Array.from(this.serviceStatus.entries())
      .filter(([_, status]) => !status.healthy)
      .map(([name, status]) => ({ name, ...status }))
  }

  /**
   * Get service status
   */
  getServiceStatus(serviceName) {
    return this.serviceStatus.get(serviceName)
  }

  /**
   * Get overall service health
   */
  getOverallHealth() {
    const totalServices = this.getAllServices().length
    const healthyServices = this.getHealthyServices().length
    const healthPercentage = (healthyServices / totalServices) * 100

    return {
      healthy: healthPercentage >= 70,
      percentage: Math.round(healthPercentage),
      total: totalServices,
      healthy: healthyServices,
      unhealthy: totalServices - healthyServices,
      services: Object.fromEntries(this.serviceStatus),
    }
  }

  setupServiceMonitoring(intervalMinutes = 5) {
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval)
    }

    this.healthCheckInterval = setInterval(async () => {
      try {
        await this.performHealthCheck()
        console.log('🔄 Service health check completed')
      } catch (error) {
        console.error('❌ Scheduled health check failed:', error)
      }
    }, intervalMinutes * 60 * 1000)
  }

  /**
   * Stop service monitoring
   */
  stopMonitoring() {
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval)
      this.healthCheckInterval = null
      console.log('⏹️ Service monitoring stopped')
    }
  }

  /**
   * Check if specific service is available
   */
  isServiceAvailable(serviceName) {
    const service = this.getServiceByName(serviceName)
    if (!service) return false

    const status = this.serviceStatus.get(service.constructor.name)
    return status ? status.healthy : false
  }

  /**
   * Get service by name
   */
  getServiceByName(serviceName) {
    const services = {
      'AuthService': this.auth,
      'ExpenseService': this.expense,
      'BudgetService': this.budget,
      'ProfileService': this.profile,
      'AnalyticsService': this.analytics,
      'AIService': this.ai,
      'NotificationService': this.notification,
    }
    return services[serviceName]
  }

  /**
   * Execute operation with fallback services
   */
  async executeWithFallback(operation, fallbackServices = []) {
    try {
      return await operation()
    } catch (error) {
      // Try fallback services if operation fails
      for (const fallbackService of fallbackServices) {
        try {
          return await operation(fallbackService)
        } catch (fallbackError) {
          continue
        }
      }
      throw error
    }
  }

  /**
   * Batch operations across multiple services
   */
  async batchOperation(operations) {
    const results = await Promise.allSettled(
      operations.map(({ service, method, args }) => 
        service[method](...args)
      )
    )

    return results.map((result, index) => ({
      index,
      service: operations[index].service.constructor.name,
      method: operations[index].method,
      success: result.status === 'fulfilled',
      data: result.status === 'fulfilled' ? result.value : null,
      error: result.status === 'rejected' ? result.reason.message : null,
    }))
  }

  /**
   * Cleanup resources
   */
  cleanup() {
    this.stopMonitoring()
    console.log('🧹 Service manager cleanup completed')
  }
}

// ========================================
// Create global service manager instance
// ========================================

const serviceManager = new ServiceManager()

// ========================================
// Convenience Functions
// ========================================

/**
 * Quick health check for all services
 */
export async function checkAllServices() {
  return await serviceManager.performHealthCheck()
}

/**
 * Get service health summary
 */
export function getHealthSummary() {
  return serviceManager.getOverallHealth()
}

/**
 * Initialize all services
 */
export async function initializeServices() {
  return await serviceManager.initialize()
}

/**
 * Get specific service instance
 */
export function getService(serviceName) {
  return serviceManager.getServiceByName(serviceName)
}

/**
 * Check if service is available
 */
export function isServiceHealthy(serviceName) {
  return serviceManager.isServiceAvailable(serviceName)
}

/**
 * Batch execute operations across services
 */
export async function batchExecute(operations) {
  return await serviceManager.batchOperation(operations)
}

// ========================================
// Environment Configuration
// ========================================

/**
 * Check if running in development mode
 */
export const isDevelopment = import.meta.env.MODE === 'development'

/**
 * Check if running in production mode
 */
export const isProduction = import.meta.env.MODE === 'production'

/**
 * Get current environment
 */
export const environment = {
  mode: import.meta.env.MODE,
  dev: isDevelopment,
  prod: isProduction,
  baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  services: {
    auth: import.meta.env.VITE_AUTH_SERVICE_URL || 'http://localhost:8081',
    expense: import.meta.env.VITE_EXPENSE_SERVICE_URL || 'http://localhost:8082',
    budget: import.meta.env.VITE_BUDGET_SERVICE_URL || 'http://localhost:8083',
    profile: import.meta.env.VITE_PROFILE_SERVICE_URL || 'http://localhost:8084',
    analytics: import.meta.env.VITE_ANALYTICS_SERVICE_URL || 'http://localhost:8085',
    ai: import.meta.env.VITE_AI_SERVICE_URL || 'http://localhost:8086',
    notification: import.meta.env.VITE_NOTIFICATION_SERVICE_URL || 'http://localhost:8087',
  },
}

// ========================================
// Development Utilities
// ========================================

/**
 * Log service status (development only)
 */
export function logServiceStatus() {
  if (isDevelopment) {
    console.group('🔍 Service Status')
    const health = serviceManager.getOverallHealth()
    console.log(`Overall Health: ${health.percentage}%`)
    console.log(`Healthy Services: ${health.healthy}/${health.total}`)
    
    serviceManager.getAllServices().forEach(service => {
      const status = serviceManager.getServiceStatus(service.constructor.name)
      console.log(`${service.constructor.name}: ${status?.healthy ? '✅' : '❌'}`, status)
    })
    console.groupEnd()
  }
}

/**
 * Mock service responses for development
 */
export function enableServiceMocks() {
  if (isDevelopment) {
    console.log('🔧 Service mocking enabled for development')
    
    // Add mock responses here if needed for development
    // This can be useful when backend services are not available
  }
}

// ========================================
// Export Everything
// ========================================

export default serviceManager

// ========================================
// Console Logging for Development
// ========================================

if (isDevelopment) {
  console.log('🚀 AI Expense Tracker Services Loaded')
  console.log('Available Services:', [
    'AuthService',
    'ExpenseService', 
    'BudgetService',
    'ProfileService',
    'AnalyticsService',
    'AIService',
    'NotificationService',
  ])
  
  // Log initial health status
  setTimeout(() => {
    logServiceStatus()
  }, 1000)
}

