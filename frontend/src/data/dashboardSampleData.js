import { unifiedApi } from '../services/unifiedApi'

export const fetchDashboardData = async (timeRange = 'month') => {
  try {
    const now = new Date()
    const currentYear = now.getFullYear()
    const currentMonth = now.getMonth() + 1

    // Calculate date ranges
    const startDate = new Date(currentYear, currentMonth - 1, 1)
    const endDate = new Date(currentYear, currentMonth, 0)

    // Prepare parameters for API calls
    const expenseParams = {
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      limit: 1000
    }

    const analyticsParams = {
      year: currentYear,
      month: currentMonth,
      period: timeRange
    }

    // Make parallel API calls
    const [expensesResponse, categoriesResponse, monthlyReportResponse, aiTipsResponse] = await Promise.allSettled([
      // Get all expenses for current month
      unifiedApi.getExpenses(expenseParams),
      // Get categories breakdown
      unifiedApi.getCategories(),
      // Get monthly analytics report
      unifiedApi.getMonthlyReport(analyticsParams),
      // Get AI-powered spending tips
      unifiedApi.generateSpendingTips(analyticsParams)
    ])

    // Process expenses data
    let totalSpend = 0
    let todaySpend = 0
    let categories = []
    let recentExpenses = []

    if (expensesResponse.status === 'fulfilled' && expensesResponse.value.success) {
      const expenses = expensesResponse.value.data?.content || []
      recentExpenses = expenses.slice(0, 10) // Get last 10 expenses
      
      // Calculate total spend and today's spend
      totalSpend = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0)
      
      const today = new Date().toISOString().split('T')[0]
      todaySpend = expenses
        .filter(expense => expense.expenseDate === today)
        .reduce((sum, expense) => sum + parseFloat(expense.amount || 0), 0)
    }

    // Process categories data
    if (categoriesResponse.status === 'fulfilled' && categoriesResponse.value.success) {
      const allCategories = categoriesResponse.value.data || []
      
      // Calculate spending by category from expenses
      const categorySpending = {}
      
      if (expensesResponse.status === 'fulfilled' && expensesResponse.value.success) {
        const expenses = expensesResponse.value.data?.content || []
        expenses.forEach(expense => {
          const categoryName = expense.category?.name || 'Other'
          if (!categorySpending[categoryName]) {
            categorySpending[categoryName] = 0
          }
          categorySpending[categoryName] += parseFloat(expense.amount || 0)
        })
      }
      
      // Convert to chart format
      categories = allCategories.map(category => ({
        name: category.name,
        value: categorySpending[category.name] || 0,
        icon: category.icon || '💰',
        id: category.id
      })).filter(cat => cat.value > 0) // Only include categories with spending
    }

    // Process monthly trend data
    let monthlyTrend = []
    if (monthlyReportResponse.status === 'fulfilled' && monthlyReportResponse.value.success) {
      const reportData = monthlyReportResponse.value.data
      
      // If we have trend data from analytics, use it
      if (reportData.trends && Array.isArray(reportData.trends)) {
        monthlyTrend = reportData.trends.map(trend => ({
          month: trend.month,
          amount: trend.totalAmount || trend.amount || 0
        }))
      } else {
        // Fallback: generate trend from current data
        monthlyTrend = generateMonthlyTrend(totalSpend)
      }
    } else {
      monthlyTrend = generateMonthlyTrend(totalSpend)
    }

    // Process AI tips
    let aiTips = []
    if (aiTipsResponse.status === 'fulfilled' && aiTipsResponse.value.success) {
      const tipsData = aiTipsResponse.value.data
      if (Array.isArray(tipsData)) {
        aiTips = tipsData.map(tip => ({
          emoji: tip.emoji || '💡',
          text: tip.message || tip.text || 'AI-generated spending insight'
        }))
      }
    }

    // Calculate budget used percentage
    const budgetUsedPercent = Math.min(100, (totalSpend / (totalSpend * 1.5)) * 100) // Assuming 1.5x as budget

    return {
      totalSpend,
      todaySpend,
      budgetUsedPercent,
      categories,
      monthlyTrend,
      aiTips,
      recentExpenses,
      lastUpdated: new Date().toISOString()
    }

  } catch (error) {
    console.error('Error fetching dashboard data:', error)
    
    // Return fallback data with error indication
    return {
      totalSpend: 0,
      todaySpend: 0,
      budgetUsedPercent: 0,
      categories: [],
      monthlyTrend: [],
      aiTips: [
        { emoji: "⚠️", text: "Unable to load spending tips. Please check your connection." }
      ],
      recentExpenses: [],
      lastUpdated: new Date().toISOString(),
      error: error.message
    }
  }
}

/**
 * Generate monthly trend data based on current spending
 */
const generateMonthlyTrend = (currentTotal) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const currentMonth = new Date().getMonth()
  
  // Generate trend data with some variation
  return months.slice(0, currentMonth + 1).map((month, index) => {
    // Create a trend with some growth/decline
    const baseAmount = currentTotal
    const variation = (Math.random() - 0.5) * 0.4 // ±20% variation
    const monthIndex = index + 1
    const growth = (monthIndex / (currentMonth + 1)) * 0.2 // 20% growth trend
    
    return {
      month,
      amount: Math.round(baseAmount * (1 + growth + variation))
    }
  })
}

/**
 * Get current month dashboard summary
 */
export const getCurrentMonthSummary = async () => {
  const data = await fetchDashboardData()
  
  return {
    totalSpent: data.totalSpend,
    budgetUsed: data.budgetUsedPercent,
    categoryCount: data.categories.length,
    tipCount: data.aiTips.length,
    lastExpense: data.recentExpenses[0]?.expenseDate || null
  }
}

/**
 * Export dashboard data structure for backward compatibility
 */
export const dashboardData = {
  totalSpend: 0,
  todaySpend: 0,
  budgetUsedPercent: 0,
  categories: [],
  monthlyTrend: [],
  aiTips: [],
  recentExpenses: [],
  lastUpdated: new Date().toISOString()
}

// For backward compatibility, provide a function to get static-like data
export const getDashboardData = () => {
  console.warn('getDashboardData() is deprecated. Use fetchDashboardData() for dynamic data.')
  return fetchDashboardData()
}
