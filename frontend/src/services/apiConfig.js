import axios from 'axios'
import { toast } from '../hooks/useToast'

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'
const TIMEOUT = 10000

// Service endpoints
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

// Create API client
const createApiClient = (baseURL, serviceName) => {
  const client = axios.create({
    baseURL,
    timeout: TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  })

  // Request interceptor
  client.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }

      config.metadata = { startTime: new Date() }
      console.log(`🚀 API Request: ${serviceName} ${config.method?.toUpperCase()} ${config.url}`)

      return config
    },
    (error) => {
      console.error(`❌ API Request Error: ${serviceName}`, error)
      return Promise.reject(error)
    }
  )

  // Response interceptor
  client.interceptors.response.use(
    (response) => {
      const duration = new Date() - response.config.metadata.startTime
      console.log(`✅ API Response: ${serviceName} ${response.config.method?.toUpperCase()} ${response.config.url} (${duration}ms)`)

      return response
    },
    (error) => {
      const duration = error.config?.metadata ? new Date() - error.config.metadata.startTime : 0

      console.error(`❌ API Error: ${serviceName} ${error.config?.method?.toUpperCase()} ${error.config?.url} (${duration}ms)`, {
        status: error.response?.status,
        message: error.message,
        data: error.response?.data
      })

      // Handle specific error types
      if (error.response?.status === 401) {
        toast.error('Your session has expired. Please log in again.', {
          title: 'Session Expired'
        })
        localStorage.removeItem('token')
        localStorage.removeItem('refreshToken')
        window.location.href = '/login'
      } else if (error.response?.status >= 500) {
        toast.error('Server is temporarily unavailable. Please try again later.', {
          title: 'Server Error',
          duration: 6000
        })
      } else if (error.code === 'NETWORK_ERROR' || !error.response) {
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

// Create service clients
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

// API Response wrapper
class ApiResponse {
  constructor(success, data = null, error = null, pagination = null) {
    this.success = success
    this.data = data
    this.error = error
    this.pagination = pagination
  }

  static success(data, pagination = null) {
    return new ApiResponse(true, data, null, pagination)
  }

  static error(error) {
    return new ApiResponse(false, null, error)
  }
}

// Generic API methods
const apiGet = async (endpoint, params = {}, client = apiClients.gateway) => {
  try {
    const response = await client.get(endpoint, { params })
    return ApiResponse.success(response.data)
  } catch (error) {
    return ApiResponse.error(error.response?.data || error.message)
  }
}

const apiPost = async (endpoint, data = {}, client = apiClients.gateway) => {
  try {
    const response = await client.post(endpoint, data)
    return ApiResponse.success(response.data)
  } catch (error) {
    return ApiResponse.error(error.response?.data || error.message)
  }
}

const apiPut = async (endpoint, data = {}, client = apiClients.gateway) => {
  try {
    const response = await client.put(endpoint, data)
    return ApiResponse.success(response.data)
  } catch (error) {
    return ApiResponse.error(error.response?.data || error.message)
  }
}

const apiDelete = async (endpoint, client = apiClients.gateway) => {
  try {
    const response = await client.delete(endpoint)
    return ApiResponse.success(response.data)
  } catch (error) {
    return ApiResponse.error(error.response?.data || error.message)
  }
}

// Error handler
const handleApiError = (error) => {
  console.error('API Error:', error)

  let errorMessage = 'An unexpected error occurred'
  let statusCode = 500

  if (typeof error === 'string') {
    errorMessage = error
  } else if (error.response) {
    statusCode = error.response.status
    errorMessage = error.response.data?.message || error.response.data?.error || error.message
  } else if (error.message) {
    errorMessage = error.message
  }

  return {
    success: false,
    error: errorMessage,
    statusCode
  }
}

const buildQueryString = (params) => {
  const query = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      if (Array.isArray(value)) {
        value.forEach(v => query.append(key, v))
      } else {
        query.append(key, value)
      }
    }
  })

  const queryString = query.toString()
  return queryString ? `?${queryString}` : ''
}

export {
  apiGet,
  apiPost,
  apiPut,
  apiDelete,
  apiClients,
  handleApiError,
  buildQueryString,
  ApiResponse,
  SERVICE_ENDPOINTS,
  createApiClient
}
