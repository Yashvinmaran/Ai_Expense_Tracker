
import { unifiedApi } from './unifiedApi'

/**
 * AI Service for AI Expense Tracker
 * Now uses unified API for all backend communications
 */
export const aiService = {
  // Auto-categorize expense
  autoCategorize: async (description, amount = null, context = {}) => {
    try {
      console.log('🤖 Auto-categorizing expense...')
      
      const response = await unifiedApi.autoCategorizeExpense({ description, amount, context })
      
      if (response.success) {
        console.log('✅ Expense auto-categorized successfully')
        return {
          success: true,
          data: response.data,
          message: 'Expense auto-categorized successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to auto-categorize expense')
      }
    } catch (error) {
      console.error('❌ Auto-categorize failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to auto-categorize expense'
      }
    }
  },

  // Generate AI tips
  generateTips: async (categoryTotals, timeframe = 'month', userPreferences = {}) => {
    try {
      console.log('💡 Generating AI tips...')
      
      const response = await unifiedApi.generateAITips({ categoryTotals, timeframe, userPreferences })
      
      if (response.success) {
        console.log('✅ AI tips generated successfully')
        return {
          success: true,
          data: response.data,
          message: 'AI tips generated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to generate AI tips')
      }
    } catch (error) {
      console.error('❌ Generate tips failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to generate AI tips'
      }
    }
  },

  // Get spending forecast
  getSpendingForecast: async (historicalData, forecastPeriod = '3months', confidence = 0.8) => {
    try {
      console.log('🔮 Getting spending forecast...')
      
      const response = await unifiedApi.getSpendingForecast({ historicalData, forecastPeriod, confidence })
      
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

  // Get personalized spending insights
  getSpendingInsights: async (timeframe = 'month', includePredictions = true) => {
    try {
      console.log('💡 Getting personalized spending insights...')
      
      const response = await unifiedApi.getSpendingInsights({ timeframe, includePredictions })
      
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

  // Get spending predictions
  getSpendingPredictions: async (period = '3months', categories = []) => {
    try {
      console.log('🔮 Getting spending predictions...')
      
      const response = await unifiedApi.getSpendingPredictions({ period, categories })
      
      if (response.success) {
        console.log('✅ Spending predictions retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Spending predictions retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get spending predictions')
      }
    } catch (error) {
      console.error('❌ Get spending predictions failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get spending predictions'
      }
    }
  },

  // Get budget recommendations
  getBudgetRecommendations: async (currentBudget = {}, spendingHistory = []) => {
    try {
      console.log('💰 Getting budget recommendations...')
      
      const response = await unifiedApi.getBudgetRecommendations({ currentBudget, spendingHistory })
      
      if (response.success) {
        console.log('✅ Budget recommendations retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget recommendations retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get budget recommendations')
      }
    } catch (error) {
      console.error('❌ Get budget recommendations failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get budget recommendations'
      }
    }
  },

  // Chat with AI assistant
  chatWithAI: async (message, conversationId = null, context = {}) => {
    try {
      console.log('💬 Chatting with AI assistant...')
      
      const response = await unifiedApi.chatWithAI({ message, conversationId, context })
      
      if (response.success) {
        console.log('✅ AI chat response received')
        return {
          success: true,
          data: response.data,
          message: 'AI chat response received'
        }
      } else {
        throw new Error(response.error || 'Failed to chat with AI')
      }
    } catch (error) {
      console.error('❌ Chat with AI failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to chat with AI'
      }
    }
  },

  // Get conversation history
  getConversationHistory: async (conversationId, limit = 50) => {
    try {
      console.log('📚 Getting conversation history...')
      
      const response = await unifiedApi.getConversationHistory({ conversationId, limit })
      
      if (response.success) {
        console.log('✅ Conversation history retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Conversation history retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get conversation history')
      }
    } catch (error) {
      console.error('❌ Get conversation history failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get conversation history'
      }
    }
  },

  // Analyze spending patterns
  analyzeSpendingPatterns: async (timeframe = '6months', includeSeasonality = true) => {
    try {
      console.log('📊 Analyzing spending patterns...')
      
      const response = await unifiedApi.analyzeSpendingPatterns({ timeframe, includeSeasonality })
      
      if (response.success) {
        console.log('✅ Spending patterns analyzed successfully')
        return {
          success: true,
          data: response.data,
          message: 'Spending patterns analyzed successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to analyze spending patterns')
      }
    } catch (error) {
      console.error('❌ Analyze spending patterns failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to analyze spending patterns'
      }
    }
  },

  // Get cost-saving suggestions
  getCostSavingSuggestions: async (spendingData = {}, goals = {}) => {
    try {
      console.log('💰 Getting cost-saving suggestions...')
      
      const response = await unifiedApi.getCostSavingSuggestions({ spendingData, goals })
      
      if (response.success) {
        console.log('✅ Cost-saving suggestions retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Cost-saving suggestions retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get cost-saving suggestions')
      }
    } catch (error) {
      console.error('❌ Get cost-saving suggestions failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get cost-saving suggestions'
      }
    }
  },

  // Detect anomalies in spending
  detectSpendingAnomalies: async (expenses, sensitivity = 0.7) => {
    try {
      console.log('🚨 Detecting spending anomalies...')
      
      const response = await unifiedApi.detectSpendingAnomalies({ expenses, sensitivity })
      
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

  // Get financial health score
  getFinancialHealthScore: async (userData = {}) => {
    try {
      console.log('🏥 Getting financial health score...')
      
      const response = await unifiedApi.getFinancialHealthScore({ userData })
      
      if (response.success) {
        console.log('✅ Financial health score retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Financial health score retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get financial health score')
      }
    } catch (error) {
      console.error('❌ Get financial health score failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get financial health score'
      }
    }
  },

  // Get AI capabilities
  getAICapabilities: async () => {
    try {
      console.log('🎯 Getting AI capabilities...')
      
      const response = await unifiedApi.getAICapabilities()
      
      if (response.success) {
        console.log('✅ AI capabilities retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'AI capabilities retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get AI capabilities')
      }
    } catch (error) {
      console.error('❌ Get AI capabilities failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get AI capabilities'
      }
    }
  },

  // Export AI insights
  exportAIInsights: async (format = 'pdf') => {
    try {
      console.log('📊 Exporting AI insights...')
      
      const response = await unifiedApi.exportAIInsights({ format })
      
      if (response.success) {
        console.log('✅ AI insights exported successfully')
        return {
          success: true,
          data: response.data,
          message: 'AI insights exported successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to export AI insights')
      }
    } catch (error) {
      console.error('❌ Export AI insights failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to export AI insights'
      }
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await unifiedApi.get('ai', '/actuator/health')
      
      return {
        success: response.success,
        data: response.data || { status: 'UP' },
        status: response.data?.status || 'UP'
      }
    } catch (error) {
      console.error('❌ AI service health check failed:', error)
      return {
        success: false,
        error: error.message,
        status: 'DOWN'
      }
    }
  }
}

