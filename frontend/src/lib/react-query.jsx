import { QueryClient } from '@tanstack/react-query'
import { initializeApi, handleApiError } from '../services/api.js'
import ErrorBoundary from '../components/ui/ErrorBoundary'

// Create React Query client
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors (client errors)
        if (error?.status >= 400 && error?.status < 500) {
          return false
        }
        // Retry up to 3 times for network errors or server errors
        return failureCount < 3
      },
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: (failureCount, error) => {
        // Don't retry mutations on client errors
        if (error?.status >= 400 && error?.status < 500) {
          return false
        }
        return failureCount < 2
      },
    },
  },
})



/**
 * Create standardized query configuration
 * @param {Object} options - Query options
 * @returns {Object} - Formatted query config
 */
export const createQueryConfig = (options = {}) => ({
  enabled: options.enabled !== false,
  staleTime: options.staleTime || 5 * 60 * 1000,
  cacheTime: options.cacheTime || 10 * 60 * 1000,
  refetchOnWindowFocus: options.refetchOnWindowFocus !== false,
  refetchOnMount: options.refetchOnMount !== false,
  refetchOnReconnect: options.refetchOnReconnect !== false,
  ...options,
})

/**
 * Error handling wrapper for queries
 * @param {Function} queryFn - Query function
 * @returns {Function} - Wrapped query function
 */
export const withErrorHandling = (queryFn) => {
  return async (...args) => {
    try {
      const result = await queryFn(...args)
      return result
    } catch (error) {
      console.error('Query error:', error)
      throw handleApiError(error)
    }
  }
}

export const useCurrentUserQuery = () => ({
  queryKey: ['auth', 'current-user'],
  queryFn: withErrorHandling(async () => {
    const { authService } = await import('../services/index.js')
    const result = await authService.getCurrentUser()
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  enabled: !!localStorage.getItem('token'),
  retry: false,
})

export const useLoginMutation = () => ({
  mutationFn: async (credentials) => {
    const { authService } = await import('../services/index.js')
    const result = await authService.login(credentials)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: (data) => {
    queryClient.setQueryData(['auth', 'current-user'], data.user)
  },
})

export const useRegisterMutation = () => ({
  mutationFn: async (userData) => {
    const { authService } = await import('../services/index.js')
    const result = await authService.register(userData)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: (data) => {
    queryClient.setQueryData(['auth', 'current-user'], data.user)
  },
})

export const useLogoutMutation = () => ({
  mutationFn: async () => {
    const { authService } = await import('../services/index.js')
    await authService.logout()
  },
  onSuccess: () => {
    queryClient.clear()
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
  },
})


export const useExpensesQuery = (filters = {}) => ({
  queryKey: ['expenses', filters],
  queryFn: withErrorHandling(async () => {
    const { expenseService } = await import('../services/index.js')
    const result = await expenseService.getExpenses(filters)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  ...createQueryConfig({ staleTime: 2 * 60 * 1000 }),
})

export const useExpenseQuery = (expenseId) => ({
  queryKey: ['expense', expenseId],
  queryFn: withErrorHandling(async () => {
    const { expenseService } = await import('../services/index.js')
    const result = await expenseService.getExpense(expenseId)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  enabled: !!expenseId,
})

export const useCreateExpenseMutation = () => ({
  mutationFn: async (expenseData) => {
    const { expenseService } = await import('../services/index.js')
    const result = await expenseService.createExpense(expenseData)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: () => {
    queryClient.invalidateQueries(['expenses'])
  },
})

export const useUpdateExpenseMutation = () => ({
  mutationFn: async ({ expenseId, expenseData }) => {
    const { expenseService } = await import('../services/index.js')
    const result = await expenseService.updateExpense(expenseId, expenseData)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: (data, variables) => {
    queryClient.setQueryData(['expense', variables.expenseId], data)
    queryClient.invalidateQueries(['expenses'])
  },
})

export const useDeleteExpenseMutation = () => ({
  mutationFn: async (expenseId) => {
    const { expenseService } = await import('../services/index.js')
    const result = await expenseService.deleteExpense(expenseId)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: (data, expenseId) => {
    queryClient.removeQueries(['expense', expenseId])
    queryClient.invalidateQueries(['expenses'])
  },
})

export const useCategoriesQuery = () => ({
  queryKey: ['categories'],
  queryFn: withErrorHandling(async () => {
    const { expenseService } = await import('../services/index.js')
    const result = await expenseService.getCategories()
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  staleTime: 30 * 60 * 1000,
})

export const useWalletsQuery = () => ({
  queryKey: ['wallets'],
  queryFn: withErrorHandling(async () => {
    const { expenseService } = await import('../services/index.js')
    const result = await expenseService.getWallets()
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  staleTime: 10 * 60 * 1000,
})


export const useBudgetsQuery = (filters = {}) => ({
  queryKey: ['budgets', filters],
  queryFn: withErrorHandling(async () => {
    const { budgetService } = await import('../services/index.js')
    const result = await budgetService.getBudgets(filters)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  ...createQueryConfig({ staleTime: 5 * 60 * 1000 }),
})

export const useBudgetQuery = (budgetId) => ({
  queryKey: ['budget', budgetId],
  queryFn: withErrorHandling(async () => {
    const { budgetService } = await import('../services/index.js')
    const result = await budgetService.getBudget(budgetId)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  enabled: !!budgetId,
})

export const useBudgetProgressQuery = (budgetId) => ({
  queryKey: ['budget', budgetId, 'progress'],
  queryFn: withErrorHandling(async () => {
    const { budgetService } = await import('../services/index.js')
    const result = await budgetService.getBudgetProgress(budgetId)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  enabled: !!budgetId,
  refetchInterval: 5 * 60 * 1000,
})

export const useCreateBudgetMutation = () => ({
  mutationFn: async (budgetData) => {
    const { budgetService } = await import('../services/index.js')
    const result = await budgetService.createBudget(budgetData)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: () => {
    queryClient.invalidateQueries(['budgets'])
  },
})

export const useUpdateBudgetMutation = () => ({
  mutationFn: async ({ budgetId, budgetData }) => {
    const { budgetService } = await import('../services/index.js')
    const result = await budgetService.updateBudget(budgetId, budgetData)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: (data, variables) => {
    queryClient.setQueryData(['budget', variables.budgetId], data)
    queryClient.invalidateQueries(['budgets'])
  },
})

export const useDeleteBudgetMutation = () => ({
  mutationFn: async (budgetId) => {
    const { budgetService } = await import('../services/index.js')
    const result = await budgetService.deleteBudget(budgetId)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: (data, budgetId) => {
    queryClient.removeQueries(['budget', budgetId])
    queryClient.invalidateQueries(['budgets'])
  },
})


export const useMonthlyReportQuery = (parameters) => ({
  queryKey: ['analytics', 'monthly-report', parameters],
  queryFn: withErrorHandling(async () => {
    const { analyticsService } = await import('../services/index.js')
    const result = await analyticsService.getMonthlyReport(parameters)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  ...createQueryConfig({ staleTime: 10 * 60 * 1000 }),
})

export const useSpendingTrendsQuery = (parameters) => ({
  queryKey: ['analytics', 'spending-trends', parameters],
  queryFn: withErrorHandling(async () => {
    const { analyticsService } = await import('../services/index.js')
    const result = await analyticsService.getSpendingTrends(parameters)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  ...createQueryConfig({ staleTime: 15 * 60 * 1000 }),
})

export const useCategoryBreakdownQuery = (parameters) => ({
  queryKey: ['analytics', 'category-breakdown', parameters],
  queryFn: withErrorHandling(async () => {
    const { analyticsService } = await import('../services/index.js')
    const result = await analyticsService.getCategoryBreakdown(parameters)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  ...createQueryConfig({ staleTime: 10 * 60 * 1000 }),
})

export const useSpendingInsightsQuery = (parameters) => ({
  queryKey: ['analytics', 'insights', parameters],
  queryFn: withErrorHandling(async () => {
    const { analyticsService } = await import('../services/index.js')
    const result = await analyticsService.getSpendingInsights(parameters)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  ...createQueryConfig({ staleTime: 20 * 60 * 1000 }),
})


export const useCategorizeExpenseMutation = () => ({
  mutationFn: async (expenseData) => {
    const { aiService } = await import('../services/index.js')
    const result = await aiService.categorizeExpense(expenseData)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
})

export const useBatchCategorizeMutation = () => ({
  mutationFn: async (expenses) => {
    const { aiService } = await import('../services/index.js')
    const result = await aiService.batchCategorizeExpenses(expenses)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: () => {
    queryClient.invalidateQueries(['expenses'])
  },
})

export const useSpendingTipsQuery = (parameters) => ({
  queryKey: ['ai', 'tips', parameters],
  queryFn: withErrorHandling(async () => {
    const { aiService } = await import('../services/index.js')
    const result = await aiService.generateSpendingTips(parameters)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  ...createQueryConfig({ staleTime: 30 * 60 * 1000 }),
})

export const useSpendingForecastQuery = (parameters) => ({
  queryKey: ['ai', 'forecast', parameters],
  queryFn: withErrorHandling(async () => {
    const { aiService } = await import('../services/index.js')
    const result = await aiService.generateSpendingForecast(parameters)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  ...createQueryConfig({ staleTime: 60 * 60 * 1000 }),
})

export const useAIInsightsQuery = (parameters) => ({
  queryKey: ['ai', 'insights', parameters],
  queryFn: withErrorHandling(async () => {
    const { aiService } = await import('../services/index.js')
    const result = await aiService.getAIInsights(parameters)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  ...createQueryConfig({ staleTime: 60 * 60 * 1000 }),
})


export const useNotificationsQuery = (filters = {}) => ({
  queryKey: ['notifications', filters],
  queryFn: withErrorHandling(async () => {
    const { notificationService } = await import('../services/index.js')
    const result = await notificationService.getNotifications(filters)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  refetchInterval: 30 * 1000,
})

export const useNotificationPreferencesQuery = () => ({
  queryKey: ['notification', 'preferences'],
  queryFn: withErrorHandling(async () => {
    const { notificationService } = await import('../services/index.js')
    const result = await notificationService.getPreferences()
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  staleTime: 30 * 60 * 1000,
})

export const useUpdatePreferencesMutation = () => ({
  mutationFn: async (preferences) => {
    const { notificationService } = await import('../services/index.js')
    const result = await notificationService.updatePreferences(preferences)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: (data) => {
    queryClient.setQueryData(['notification', 'preferences'], data)
  },
})

export const useMarkAsReadMutation = () => ({
  mutationFn: async (notificationId) => {
    const { notificationService } = await import('../services/index.js')
    const result = await notificationService.markAsRead(notificationId)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: (data, notificationId) => {
    // Update notification in cache
    queryClient.setQueryData(['notifications'], (old) => {
      if (!old) return old
      return {
        ...old,
        notifications: old.notifications.map(notif =>
          notif.id === notificationId ? { ...notif, isRead: true } : notif
        ),
        unreadCount: Math.max(0, old.unreadCount - 1)
      }
    })
  },
})

export const useMarkAllAsReadMutation = () => ({
  mutationFn: async () => {
    const { notificationService } = await import('../services/index.js')
    const result = await notificationService.markAllAsRead()
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: () => {
    // Update all notifications in cache
    queryClient.setQueryData(['notifications'], (old) => {
      if (!old) return old
      return {
        ...old,
        notifications: old.notifications.map(notif => ({ ...notif, isRead: true })),
        unreadCount: 0
      }
    })
  },
})


export const useProfileQuery = (userId) => ({
  queryKey: ['profile', userId],
  queryFn: withErrorHandling(async () => {
    const { profileService } = await import('../services/index.js')
    const result = await profileService.getProfile(userId)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  }),
  enabled: !!userId,
})

export const useUpdateProfileMutation = () => ({
  mutationFn: async ({ userId, profileData }) => {
    const { profileService } = await import('../services/index.js')
    const result = await profileService.updateProfile(userId, profileData)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: (data, variables) => {
    queryClient.setQueryData(['profile', variables.userId], data)
  },
})

export const useUpdateThemeMutation = () => ({
  mutationFn: async ({ userId, theme }) => {
    const { profileService } = await import('../services/index.js')
    const result = await profileService.updateTheme(userId, theme)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: (data, variables) => {
    queryClient.setQueryData(['profile', variables.userId], (old) => ({
      ...old,
      theme: variables.theme
    }))
  },
})

export const useUploadProfilePictureMutation = () => ({
  mutationFn: async ({ userId, imageFile, onProgress }) => {
    const { profileService } = await import('../services/index.js')
    const result = await profileService.uploadProfilePicture(userId, imageFile, onProgress)
    if (!result.success) {
      throw new Error(result.error)
    }
    return result.data
  },
  onSuccess: (data, variables) => {
    queryClient.setQueryData(['profile', variables.userId], (old) => ({
      ...old,
      pictureUrl: data.pictureUrl
    }))
  },
})

export const usePrefetch = () => {
  const queryClient = useQueryClient()

  const prefetchQuery = async (queryKey, queryFn, options = {}) => {
    await queryClient.prefetchQuery({
      queryKey,
      queryFn,
      staleTime: options.staleTime || 5 * 60 * 1000,
    })
  }

  const prefetchExpenseData = async (filters = {}) => {
    const { expenseService } = await import('../services/index.js')
    await prefetchQuery(
      ['expenses', filters],
      () => expenseService.getExpenses(filters).then(r => r.data),
      { staleTime: 2 * 60 * 1000 }
    )
  }

  const prefetchBudgetData = async (filters = {}) => {
    const { budgetService } = await import('../services/index.js')
    await prefetchQuery(
      ['budgets', filters],
      () => budgetService.getBudgets(filters).then(r => r.data),
      { staleTime: 5 * 60 * 1000 }
    )
  }

  return { prefetchQuery, prefetchExpenseData, prefetchBudgetData }
}

export const useInvalidateQueries = () => {
  const queryClient = useQueryClient()

  const invalidateAllExpenses = () => {
    queryClient.invalidateQueries({ queryKey: ['expenses'] })
    queryClient.invalidateQueries({ queryKey: ['analytics'] })
  }

  const invalidateAllBudgets = () => {
    queryClient.invalidateQueries({ queryKey: ['budgets'] })
  }

  const invalidateAllUserData = () => {
    queryClient.invalidateQueries()
  }

  return { invalidateAllExpenses, invalidateAllBudgets, invalidateAllUserData }
}


export const QueryErrorBoundary = ({ children, fallback: Fallback }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary FallbackComponent={Fallback}>
        {children}
      </ErrorBoundary>
    </QueryClientProvider>
  )
}

export const initializeReactQuery = async () => {
  try {
    await initializeApi()

    console.log('🚀 React Query initialized successfully')
    return { success: true }
  } catch (error) {
    console.error('❌ React Query initialization failed:', error)
    return { success: false, error: error.message }
  }
}


export default queryClient

