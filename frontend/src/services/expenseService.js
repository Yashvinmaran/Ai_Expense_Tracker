import { apiGet, apiPost, apiPut, apiDelete, apiClients, handleApiError, buildQueryString } from './apiConfig.js'
export const expenseService = {
  // API base URL for expense service
  baseUrl: import.meta.env.VITE_EXPENSE_SERVICE_URL || 'http://localhost:8080',

  // Get all expenses with pagination and filters
  getExpenses: async (filters = {}, page = 0, size = 10, sortBy = 'expenseDate', order = 'DESC') => {
    try {
      console.log('💰 Getting expenses...', { filters, page, size, sortBy, order })
      
      const queryString = buildQueryString({
        page: page.toString(),
        size: size.toString(),
        sortBy,
        order
      })
      
      const response = await apiPost(`/api/expenses/filter${queryString}`, filters, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Expenses retrieved successfully')
        return {
          success: true,
          data: response.data,
          pagination: response.pagination
        }
      } else {
        throw new Error(response.error || 'Failed to get expenses')
      }
    } catch (error) {
      console.error('❌ Get expenses failed:', error)
      return handleApiError(error)
    }
  },

  // Get expense by ID
  getExpense: async (id) => {
    try {
      console.log('🔍 Getting expense by ID:', id)
      
      const response = await apiGet(`/api/expenses/${id}`, {}, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Expense retrieved successfully')
        return {
          success: true,
          data: response.data
        }
      } else {
        throw new Error(response.error || 'Failed to get expense')
      }
    } catch (error) {
      console.error('❌ Get expense failed:', error)
      return handleApiError(error)
    }
  },

  // Create new expense
  createExpense: async (expenseData) => {
    try {
      console.log('💰 Creating new expense...', expenseData)
      
      const response = await apiPost('/api/expenses', {
        title: expenseData.title,
        amount: expenseData.amount,
        currency: expenseData.currency || 'USD',
        categoryId: expenseData.categoryId,
        walletId: expenseData.walletId,
        expenseDate: expenseData.expenseDate || new Date().toISOString(),
        note: expenseData.note || '',
        tags: expenseData.tags || []
      }, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Expense created successfully')
        return {
          success: true,
          data: response.data
        }
      } else {
        throw new Error(response.error || 'Failed to create expense')
      }
    } catch (error) {
      console.error('❌ Create expense failed:', error)
      return handleApiError(error)
    }
  },

  // Update expense
  updateExpense: async (id, expenseData) => {
    try {
      console.log('🔄 Updating expense:', id, expenseData)
      
      const response = await apiPut(`/api/expenses/${id}`, {
        title: expenseData.title,
        amount: expenseData.amount,
        currency: expenseData.currency,
        categoryId: expenseData.categoryId,
        walletId: expenseData.walletId,
        expenseDate: expenseData.expenseDate,
        note: expenseData.note,
        tags: expenseData.tags
      }, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Expense updated successfully')
        return {
          success: true,
          data: response.data
        }
      } else {
        throw new Error(response.error || 'Failed to update expense')
      }
    } catch (error) {
      console.error('❌ Update expense failed:', error)
      return handleApiError(error)
    }
  },

  // Delete expense
  deleteExpense: async (id) => {
    try {
      console.log('🗑️ Deleting expense:', id)
      
      const response = await apiDelete(`/api/expenses/${id}`, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Expense deleted successfully')
        return {
          success: true,
          data: response.data
        }
      } else {
        throw new Error(response.error || 'Failed to delete expense')
      }
    } catch (error) {
      console.error('❌ Delete expense failed:', error)
      return handleApiError(error)
    }
  },

  // Get categories
  getCategories: async () => {
    try {
      console.log('📂 Getting expense categories...')
      
      const response = await apiGet('/api/expenses/categories', {}, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Categories retrieved successfully')
        return {
          success: true,
          data: response.data
        }
      } else {
        throw new Error(response.error || 'Failed to get categories')
      }
    } catch (error) {
      console.error('❌ Get categories failed:', error)
      return handleApiError(error)
    }
  },

  // Get wallets
  getWallets: async () => {
    try {
      console.log('💳 Getting wallets...')
      
      const response = await apiGet('/api/expenses/wallets', {}, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Wallets retrieved successfully')
        return {
          success: true,
          data: response.data
        }
      } else {
        throw new Error(response.error || 'Failed to get wallets')
      }
    } catch (error) {
      console.error('❌ Get wallets failed:', error)
      return handleApiError(error)
    }
  },

  // Export expenses to CSV
  exportCsv: async (filters = {}) => {
    try {
      console.log('📊 Exporting expenses to CSV...')
      
      const response = await apiGet(`/api/expenses/export/csv${buildQueryString(filters)}`, {}, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Expenses exported successfully')
        return {
          success: true,
          data: response.data
        }
      } else {
        throw new Error(response.error || 'Failed to export expenses')
      }
    } catch (error) {
      console.error('❌ Export CSV failed:', error)
      return handleApiError(error)
    }
  },

  // Get monthly report
  getMonthlyReport: async (year, month) => {
    try {
      console.log('📈 Getting monthly report:', year, month)
      
      const response = await apiGet(`/api/expenses/report/${year}/${month}`, {}, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Monthly report retrieved successfully')
        return {
          success: true,
          data: response.data
        }
      } else {
        throw new Error(response.error || 'Failed to get monthly report')
      }
    } catch (error) {
      console.error('❌ Get monthly report failed:', error)
      return handleApiError(error)
    }
  },

  // Get expenses by category
  getExpensesByCategory: async (categoryId, page = 0, size = 10) => {
    try {
      console.log('📂 Getting expenses by category:', categoryId)
      
      const filters = { categoryId }
      const queryString = buildQueryString({
        ...filters,
        page: page.toString(),
        size: size.toString(),
        sortBy: 'expenseDate',
        order: 'DESC'
      })
      
      const response = await apiPost(`/api/expenses/filter${queryString}`, filters, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Category expenses retrieved successfully')
        return {
          success: true,
          data: response.data,
          pagination: response.pagination
        }
      } else {
        throw new Error(response.error || 'Failed to get category expenses')
      }
    } catch (error) {
      console.error('❌ Get category expenses failed:', error)
      return handleApiError(error)
    }
  },

  // Get expenses by date range
  getExpensesByDateRange: async (fromDate, toDate, page = 0, size = 10) => {
    try {
      console.log('📅 Getting expenses by date range:', fromDate, toDate)
      
      const filters = { fromDate, toDate }
      const queryString = buildQueryString({
        page: page.toString(),
        size: size.toString(),
        sortBy: 'expenseDate',
        order: 'DESC'
      })
      
      const response = await apiPost(`/api/expenses/filter${queryString}`, filters, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Date range expenses retrieved successfully')
        return {
          success: true,
          data: response.data,
          pagination: response.pagination
        }
      } else {
        throw new Error(response.error || 'Failed to get date range expenses')
      }
    } catch (error) {
      console.error('❌ Get date range expenses failed:', error)
      return handleApiError(error)
    }
  },

  // Bulk operations
  bulkDelete: async (expenseIds) => {
    try {
      console.log('🗑️ Bulk deleting expenses:', expenseIds)
      
      const response = await apiPost('/api/expenses/bulk-delete', {
        expenseIds
      }, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Bulk delete successful')
        return {
          success: true,
          data: response.data
        }
      } else {
        throw new Error(response.error || 'Failed to bulk delete expenses')
      }
    } catch (error) {
      console.error('❌ Bulk delete failed:', error)
      return handleApiError(error)
    }
  },

  bulkUpdateCategory: async (expenseIds, categoryId) => {
    try {
      console.log('📂 Bulk updating expense categories:', expenseIds, categoryId)
      
      const response = await apiPost('/api/expenses/bulk-update-category', {
        expenseIds,
        categoryId
      }, apiClients.expense)
      
      if (response.success) {
        console.log('✅ Bulk category update successful')
        return {
          success: true,
          data: response.data
        }
      } else {
        throw new Error(response.error || 'Failed to bulk update categories')
      }
    } catch (error) {
      console.error('❌ Bulk category update failed:', error)
      return handleApiError(error)
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await apiGet('/actuator/health', {}, apiClients.expense)
      
      return {
        success: response.status === 'UP' || response.status === 200,
        data: response.data || { status: response.status },
        status: response.status || 'UP'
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
