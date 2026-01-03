
import { unifiedApi } from './unifiedApi'

/**
 * Analytics Service for AI Expense Tracker
 * Now uses unified API for all backend communications
 */
export const analyticsService = {
  // Get monthly expense report
  getMonthlyReport: async (parameters) => {
    try {
      console.log('📊 Fetching monthly report...')
      
      const response = await unifiedApi.getMonthlyReport(parameters)
      
      if (response.success) {
        console.log('✅ Monthly report retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Monthly report retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to fetch monthly report')
      }
    } catch (error) {
      console.error('❌ Get monthly report failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to fetch monthly report'
      }
    }
  },

  // Get spending trends
  getSpendingTrends: async (parameters) => {
    try {
      console.log('📈 Fetching spending trends...')
      
      const response = await unifiedApi.getSpendingTrends(parameters)
      
      if (response.success) {
        console.log('✅ Spending trends retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Spending trends retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get spending trends')
      }
    } catch (error) {
      console.error('❌ Get spending trends failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get spending trends'
      }
    }
  },

  // Get category breakdown
  getCategoryBreakdown: async (parameters) => {
    try {
      console.log('📊 Fetching category breakdown...')
      
      const response = await unifiedApi.getCategoryBreakdown(parameters)
      
      if (response.success) {
        console.log('✅ Category breakdown retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Category breakdown retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get category breakdown')
      }
    } catch (error) {
      console.error('❌ Get category breakdown failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get category breakdown'
      }
    }
  },

  // Get spending insights
  getSpendingInsights: async (parameters) => {
    try {
      console.log('💡 Fetching spending insights...')
      
      const response = await unifiedApi.getSpendingInsights(parameters)
      
      if (response.success) {
        console.log('✅ Spending insights retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Spending insights retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get spending insights')
      }
    } catch (error) {
      console.error('❌ Get spending insights failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get spending insights'
      }
    }
  },

  // Get comparative analysis
  getComparativeAnalysis: async (parameters) => {
    try {
      console.log('🔍 Fetching comparative analysis...')
      
      const response = await unifiedApi.getComparativeAnalysis(parameters)
      
      if (response.success) {
        console.log('✅ Comparative analysis retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Comparative analysis retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get comparative analysis')
      }
    } catch (error) {
      console.error('❌ Get comparative analysis failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get comparative analysis'
      }
    }
  },

  // Get spending forecast
  getSpendingForecast: async (parameters) => {
    try {
      console.log('🔮 Fetching spending forecast...')
      
      const response = await unifiedApi.getSpendingForecast(parameters)
      
      if (response.success) {
        console.log('✅ Spending forecast retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Spending forecast retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get spending forecast')
      }
    } catch (error) {
      console.error('❌ Get spending forecast failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get spending forecast'
      }
    }
  },

  // Detect spending anomalies
  detectSpendingAnomalies: async (parameters) => {
    try {
      console.log('🚨 Detecting spending anomalies...')
      
      const response = await unifiedApi.detectSpendingAnomalies(parameters)
      
      if (response.success) {
        console.log('✅ Spending anomalies detected successfully')
        return {
          success: true,
          data: response.data,
          message: 'Spending anomalies detected successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to detect spending anomalies')
      }
    } catch (error) {
      console.error('❌ Detect spending anomalies failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to detect spending anomalies'
      }
    }
  },

  // Update analytics data
  updateAnalytics: async (parameters) => {
    try {
      console.log('🔄 Updating analytics data...')
      
      const response = await unifiedApi.updateAnalytics(parameters)
      
      if (response.success) {
        console.log('✅ Analytics data updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'Analytics data updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update analytics data')
      }
    } catch (error) {
      console.error('❌ Update analytics data failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update analytics data'
      }
    }
  },

  // Get analytics data status
  getDataStatus: async (userId) => {
    try {
      console.log(`📊 Fetching analytics data status for user ${userId}...`)
      
      const response = await unifiedApi.getAnalyticsDataStatus(userId)
      
      if (response.success) {
        console.log('✅ Analytics data status retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Analytics data status retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get analytics data status')
      }
    } catch (error) {
      console.error('❌ Get analytics data status failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get analytics data status'
      }
    }
  },

  // Get analytics capabilities
  getCapabilities: async () => {
    try {
      console.log('🎯 Fetching analytics capabilities...')
      
      const response = await unifiedApi.getAnalyticsCapabilities()
      
      if (response.success) {
        console.log('✅ Analytics capabilities retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Analytics capabilities retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get analytics capabilities')
      }
    } catch (error) {
      console.error('❌ Get analytics capabilities failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get analytics capabilities'
      }
    }
  },

  // Format data for charts
  formatForChart: (data, chartType) => {
    try {
      console.log('📊 Formatting data for chart:', chartType)
      
      switch (chartType) {
        case 'line':
          return {
            labels: data.dates || [],
            datasets: [
              {
                label: 'Expenses',
                data: data.expenses || [],
                borderColor: 'rgb(99, 102, 241)',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                tension: 0.4,
              }
            ],
          }
          
        case 'bar':
          return {
            labels: data.categories || [],
            datasets: [
              {
                label: 'Amount',
                data: data.amounts || [],
                backgroundColor: [
                  'rgba(99, 102, 241, 0.8)',
                  'rgba(34, 197, 94, 0.8)',
                  'rgba(251, 191, 36, 0.8)',
                  'rgba(239, 68, 68, 0.8)',
                  'rgba(139, 92, 246, 0.8)',
                ],
              },
            ],
          }
          
        case 'pie':
          const colors = [
            '#6366f1', '#22c55e', '#f59e0b', '#ef4444', 
            '#8b5cf6', '#06b6d4', '#84cc16', '#f97316'
          ]
          return {
            labels: data.labels || [],
            datasets: [
              {
                data: data.values || [],
                backgroundColor: colors.slice(0, (data.labels || []).length),
                borderWidth: 2,
                borderColor: '#ffffff',
              },
            ],
          }
          
        default:
          return data
      }
    } catch (error) {
      console.error('❌ Format chart data failed:', error)
      return data
    }
  },

  // Calculate growth rate
  calculateGrowthRate: (currentValue, previousValue) => {
    if (previousValue === 0) {
      return {
        rate: currentValue > 0 ? 100 : 0,
        type: currentValue > 0 ? 'new' : 'no-change',
        absolute: currentValue,
      }
    }

    const rate = ((currentValue - previousValue) / previousValue) * 100
    const absolute = currentValue - previousValue

    return {
      rate: Math.round(rate * 100) / 100,
      type: rate > 0 ? 'increase' : rate < 0 ? 'decrease' : 'no-change',
      absolute: Math.round(absolute * 100) / 100,
    }
  },

  // Get available timeframes
  getAvailableTimeframes: () => {
    return [
      { value: 'week', label: 'This Week', description: 'Last 7 days' },
      { value: 'month', label: 'This Month', description: 'Current month' },
      { value: 'quarter', label: 'This Quarter', description: 'Last 3 months' },
      { value: 'year', label: 'This Year', description: 'Current year' },
      { value: 'custom', label: 'Custom Range', description: 'Select date range' },
    ]
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await unifiedApi.get('analytics', '/actuator/health')
      
      return {
        success: response.success,
        data: response.data || { status: 'UP' },
        status: response.data?.status || 'UP'
      }
    } catch (error) {
      console.error('❌ Analytics service health check failed:', error)
      return {
        success: false,
        error: error.message,
        status: 'DOWN'
      }
    }
  }
}

