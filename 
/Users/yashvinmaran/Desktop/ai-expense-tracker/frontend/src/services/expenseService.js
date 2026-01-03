
import { unifiedApi } from './unifiedApi'

/**
 * Expense Service for AI Expense Tracker
 * Now uses unified API for all backend communications
 */
export const expenseService = {
  // Get all expenses with filters
  getExpenses: async (filters = {}, page = 0, size = 10, sortBy = 'expenseDate', sortDirection = 'DESC') => {
    try {
      console.log('💰 Fetching expenses...')
      
      const params = {
        page,
        size,
        sortBy,
        sortDirection,
        ...filters
      }
      
      const response = await unifiedApi.getExpenses(params)
      
      if (response.success) {
        console.log('✅ Expenses retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Expenses retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to fetch expenses')
      }
    } catch (error) {
      console.error('❌ Get expenses failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to fetch expenses'
      }
    }
  },

  // Get single expense by ID
  getExpense: async (expenseId) => {
    try {
      console.log(`💰 Fetching expense ${expenseId}...`)
      
      const response = await unifiedApi.getExpense(expenseId)
      
      if (response.success) {
        console.log('✅ Expense retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Expense retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to fetch expense')
      }
    } catch (error) {
      console.error('❌ Get expense failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to fetch expense'
      }
    }
  },

  // Create new expense
  createExpense: async (expenseData) => {
    try {
      console.log('💰 Creating expense...')
      
      const response = await unifiedApi.createExpense(expenseData)
      
      if (response.success) {
        console.log('✅ Expense created successfully')
        return {
          success: true,
          data: response.data,
          message: 'Expense created successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to create expense')
      }
    } catch (error) {
      console.error('❌ Create expense failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to create expense'
      }
    }
  },

  // Update existing expense
  updateExpense: async (expenseId, expenseData) => {
    try {
      console.log(`💰 Updating expense ${expenseId}...`)
      
      const response = await unifiedApi.updateExpense(expenseId, expenseData)
      
      if (response.success) {
        console.log('✅ Expense updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'Expense updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update expense')
      }
    } catch (error) {
      console.error('❌ Update expense failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update expense'
      }
    }
  },

  // Delete expense
  deleteExpense: async (expenseId) => {
    try {
      console.log(`💰 Deleting expense ${expenseId}...`)
      
      const response = await unifiedApi.deleteExpense(expenseId)
      
      if (response.success) {
        console.log('✅ Expense deleted successfully')
        return {
          success: true,
          data: response.data,
          message: 'Expense deleted successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to delete expense')
      }
    } catch (error) {
      console.error('❌ Delete expense failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to delete expense'
      }
    }
  },

  // Get categories
  getCategories: async () => {
    try {
      console.log('📂 Fetching categories...')
      
      const response = await unifiedApi.getCategories()
      
      if (response.success) {
        console.log('✅ Categories retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Categories retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to fetch categories')
      }
    } catch (error) {
      console.error('❌ Get categories failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to fetch categories'
      }
    }
  },

  // Get wallets
  getWallets: async () => {
    try {
      console.log('👛 Fetching wallets...')
      
      const response = await unifiedApi.getWallets()
      
      if (response.success) {
        console.log('✅ Wallets retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Wallets retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to fetch wallets')
      }
    } catch (error) {
      console.error('❌ Get wallets failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to fetch wallets'
      }
    }
  },

  // Export expenses to CSV
  exportCsv: async (filters = {}) => {
    try {
      console.log('📊 Exporting expenses to CSV...')
      
      const response = await unifiedApi.exportExpensesCsv(filters)
      
      if (response.success) {
        console.log('✅ Expenses exported successfully')
        return {
          success: true,
          data: response.data,
          message: 'Expenses exported successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to export expenses')
      }
    } catch (error) {
      console.error('❌ Export CSV failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to export expenses'
      }
    }
  },

  // Get monthly report
  getMonthlyReport: async (year, month) => {
    try {
      console.log('📈 Getting monthly report:', year, month)
      
      const response = await unifiedApi.getMonthlyReport({ year, month })
      
      if (response.success) {
        console.log('✅ Monthly report retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Monthly report retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get monthly report')
      }
    } catch (error) {
      console.error('❌ Get monthly report failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get monthly report'
      }
    }
  },

  // Get expenses by category
  getExpensesByCategory: async (categoryId, page = 0, size = 10) => {
    try {
      console.log('📂 Getting expenses by category:', categoryId)
      
      const params = {
        categoryId,
        page,
        size,
        sortBy: 'expenseDate',
        sortDirection: 'DESC'
      }
      
      const response = await unifiedApi.getExpenses(params)
      
      if (response.success) {
        console.log('✅ Category expenses retrieved successfully')
        return {
          success: true,
          data: response.data,
          pagination: response.pagination,
          message: 'Category expenses retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get category expenses')
      }
    } catch (error) {
      console.error('❌ Get category expenses failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get category expenses'
      }
    }
  },

  // Get expenses by date range
  getExpensesByDateRange: async (fromDate, toDate, page = 0, size = 10) => {
    try {
      console.log('📅 Getting expenses by date range:', fromDate, toDate)
      
      const params = {
        fromDate,
        toDate,
        page,
        size,
        sortBy: 'expenseDate',
        sortDirection: 'DESC'
      }
      
      const response = await unifiedApi.getExpenses(params)
      
      if (response.success) {
        console.log('✅ Date range expenses retrieved successfully')
        return {
          success: true,
          data: response.data,
          pagination: response.pagination,
          message: 'Date range expenses retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get date range expenses')
      }
    } catch (error) {
      console.error('❌ Get date range expenses failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get date range expenses'
      }
    }
  },

  // Bulk operations
  bulkDelete: async (expenseIds) => {
    try {
      console.log('🗑️ Bulk deleting expenses:', expenseIds)
      
      const response = await unifiedApi.bulkDeleteExpenses(expenseIds)
      
      if (response.success) {
        console.log('✅ Bulk delete successful')
        return {
          success: true,
          data: response.data,
          message: 'Bulk delete successful'
        }
      } else {
        throw new Error(response.error || 'Failed to bulk delete expenses')
      }
    } catch (error) {
      console.error('❌ Bulk delete failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to bulk delete expenses'
      }
    }
  },

  bulkUpdateCategory: async (expenseIds, categoryId) => {
    try {
      console.log('📂 Bulk updating expense categories:', expenseIds, categoryId)
      
      const response = await unifiedApi.bulkUpdateCategory(expenseIds, categoryId)
      
      if (response.success) {
        console.log('✅ Bulk category update successful')
        return {
          success: true,
          data: response.data,
          message: 'Bulk category update successful'
        }
      } else {
        throw new Error(response.error || 'Failed to bulk update categories')
      }
    } catch (error) {
      console.error('❌ Bulk category update failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to bulk update categories'
      }
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await unifiedApi.get('expense', '/actuator/health')
      
      return {
        success: response.success,
        data: response.data || { status: 'UP' },
        status: response.data?.status || 'UP'
      }
    } catch (error) {
      console.error('❌ Expense service health check failed:', error)
      return {
        success: false,
        error: error.message,
        status: 'DOWN'
      }
    }
  }
}

