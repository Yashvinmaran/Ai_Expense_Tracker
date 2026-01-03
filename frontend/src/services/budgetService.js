import { unifiedApi } from './unifiedApi'

export const budgetService = {
  // Get all budgets with filters
  getBudgets: async (filters = {}, page = 0, size = 10, sortBy = 'createdAt', sortDirection = 'DESC') => {
    try {
      console.log('💰 Fetching budgets...')
      
      const params = {
        page,
        size,
        sortBy,
        sortDirection,
        ...filters
      }
      
      const response = await unifiedApi.getBudgets(params)
      
      if (response.success) {
        console.log('✅ Budgets retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budgets retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to fetch budgets')
      }
    } catch (error) {
      console.error('❌ Get budgets failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to fetch budgets'
      }
    }
  },

  // Get budget for specific year/month
  getBudget: async (year, month) => {
    try {
      console.log(`💰 Fetching budget for ${year}-${month}...`)
      
      const response = await unifiedApi.getBudget({ year, month })
      
      if (response.success) {
        console.log('✅ Budget retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to fetch budget')
      }
    } catch (error) {
      console.error('❌ Get budget failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to fetch budget'
      }
    }
  },

  // Create new budget
  createBudget: async (budgetData) => {
    try {
      console.log('💰 Creating budget...')
      
      const response = await unifiedApi.createBudget(budgetData)
      
      if (response.success) {
        console.log('✅ Budget created successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget created successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to create budget')
      }
    } catch (error) {
      console.error('❌ Create budget failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to create budget'
      }
    }
  },

  // Update budget
  updateBudget: async (budgetId, budgetData) => {
    try {
      console.log(`💰 Updating budget ${budgetId}...`)
      
      const response = await unifiedApi.updateBudget(budgetId, budgetData)
      
      if (response.success) {
        console.log('✅ Budget updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update budget')
      }
    } catch (error) {
      console.error('❌ Update budget failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update budget'
      }
    }
  },

  // Delete budget
  deleteBudget: async (budgetId) => {
    try {
      console.log(`💰 Deleting budget ${budgetId}...`)
      
      const response = await unifiedApi.deleteBudget(budgetId)
      
      if (response.success) {
        console.log('✅ Budget deleted successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget deleted successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to delete budget')
      }
    } catch (error) {
      console.error('❌ Delete budget failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to delete budget'
      }
    }
  },

  // Get budget vs actual spending comparison
  getBudgetComparison: async (year, month) => {
    try {
      console.log(`📊 Fetching budget comparison for ${year}-${month}...`)
      
      const response = await unifiedApi.getBudgetComparison({ year, month })
      
      if (response.success) {
        console.log('✅ Budget comparison retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget comparison retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get budget comparison')
      }
    } catch (error) {
      console.error('❌ Get budget comparison failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get budget comparison'
      }
    }
  },

  // Get budget progress
  getBudgetProgress: async (budgetId) => {
    try {
      console.log(`📈 Fetching budget progress for ${budgetId}...`)
      
      const response = await unifiedApi.getBudgetProgress(budgetId)
      
      if (response.success) {
        console.log('✅ Budget progress retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget progress retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get budget progress')
      }
    } catch (error) {
      console.error('❌ Get budget progress failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get budget progress'
      }
    }
  },

  // Get budget alerts
  getBudgetAlerts: async () => {
    try {
      console.log('🔔 Fetching budget alerts...')
      
      const response = await unifiedApi.getBudgetAlerts()
      
      if (response.success) {
        console.log('✅ Budget alerts retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget alerts retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get budget alerts')
      }
    } catch (error) {
      console.error('❌ Get budget alerts failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get budget alerts'
      }
    }
  },

  // Get budgets by category
  getBudgetsByCategory: async (year, month, categoryId) => {
    try {
      console.log(`📂 Fetching budgets by category ${categoryId}...`)
      
      const response = await unifiedApi.getBudgetsByCategory({ year, month, categoryId })
      
      if (response.success) {
        console.log('✅ Category budgets retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Category budgets retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get category budgets')
      }
    } catch (error) {
      console.error('❌ Get category budgets failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get category budgets'
      }
    }
  },

  // Get budget summary for dashboard
  getBudgetSummary: async (year, month) => {
    try {
      console.log(`📊 Fetching budget summary for ${year}-${month}...`)
      
      const response = await unifiedApi.getBudgetSummary({ year, month })
      
      if (response.success) {
        console.log('✅ Budget summary retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget summary retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get budget summary')
      }
    } catch (error) {
      console.error('❌ Get budget summary failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get budget summary'
      }
    }
  },

  // Get budget analytics
  getBudgetAnalytics: async (budgetId, options = {}) => {
    try {
      console.log(`📈 Fetching budget analytics for ${budgetId}...`)
      
      const response = await unifiedApi.getBudgetAnalytics({ budgetId, ...options })
      
      if (response.success) {
        console.log('✅ Budget analytics retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget analytics retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get budget analytics')
      }
    } catch (error) {
      console.error('❌ Get budget analytics failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get budget analytics'
      }
    }
  },

  // Update budget alerts settings
  updateAlertSettings: async (budgetId, alertSettings) => {
    try {
      console.log(`🔔 Updating budget alert settings for ${budgetId}...`)
      
      const response = await unifiedApi.updateBudgetAlertSettings(budgetId, alertSettings)
      
      if (response.success) {
        console.log('✅ Budget alert settings updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget alert settings updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update budget alert settings')
      }
    } catch (error) {
      console.error('❌ Update budget alert settings failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update budget alert settings'
      }
    }
  },

  // Clone budget to new period
  cloneBudget: async (sourceBudgetId, targetYear, targetMonth) => {
    try {
      console.log(`📋 Cloning budget ${sourceBudgetId} to ${targetYear}-${targetMonth}...`)
      
      const response = await unifiedApi.cloneBudget({ sourceBudgetId, targetYear, targetMonth })
      
      if (response.success) {
        console.log('✅ Budget cloned successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget cloned successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to clone budget')
      }
    } catch (error) {
      console.error('❌ Clone budget failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to clone budget'
      }
    }
  },

  // Export budget report
  exportBudgetReport: async (year, month, format = 'pdf') => {
    try {
      console.log(`📊 Exporting budget report for ${year}-${month}...`)
      
      const response = await unifiedApi.exportBudgetReport({ year, month, format })
      
      if (response.success) {
        console.log('✅ Budget report exported successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget report exported successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to export budget report')
      }
    } catch (error) {
      console.error('❌ Export budget report failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to export budget report'
      }
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await unifiedApi.get('budget', '/actuator/health')
      
      return {
        success: response.success,
        data: response.data || { status: 'UP' },
        status: response.data?.status || 'UP'
      }
    } catch (error) {
      console.error('❌ Budget service health check failed:', error)
      return {
        success: false,
        error: error.message,
        status: 'DOWN'
      }
    }
  }
}

