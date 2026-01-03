import { unifiedApi } from './unifiedApi'

export const notificationService = {
  // Get all notifications
  getNotifications: async (filters = {}) => {
    try {
      console.log('🔔 Fetching notifications...')
      
      const response = await unifiedApi.getNotifications(filters)
      
      if (response.success) {
        console.log('✅ Notifications retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Notifications retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get notifications')
      }
    } catch (error) {
      console.error('❌ Get notifications failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get notifications'
      }
    }
  },

  // Get single notification by ID
  getNotification: async (notificationId) => {
    try {
      console.log(`🔍 Fetching notification ${notificationId}...`)
      
      const response = await unifiedApi.getNotification(notificationId)
      
      if (response.success) {
        console.log('✅ Notification retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Notification retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get notification')
      }
    } catch (error) {
      console.error('❌ Get notification failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get notification'
      }
    }
  },

  // Mark notification as read
  markAsRead: async (notificationId) => {
    try {
      console.log(`✅ Marking notification ${notificationId} as read...`)
      
      const response = await unifiedApi.markNotificationAsRead(notificationId)
      
      if (response.success) {
        console.log('✅ Notification marked as read')
        return {
          success: true,
          data: response.data,
          message: 'Notification marked as read'
        }
      } else {
        throw new Error(response.error || 'Failed to mark notification as read')
      }
    } catch (error) {
      console.error('❌ Mark as read failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to mark notification as read'
      }
    }
  },

  // Mark all notifications as read
  markAllAsRead: async () => {
    try {
      console.log('✅ Marking all notifications as read...')
      
      const response = await unifiedApi.markAllNotificationsAsRead()
      
      if (response.success) {
        console.log('✅ All notifications marked as read')
        return {
          success: true,
          data: response.data,
          message: 'All notifications marked as read'
        }
      } else {
        throw new Error(response.error || 'Failed to mark all notifications as read')
      }
    } catch (error) {
      console.error('❌ Mark all as read failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to mark all notifications as read'
      }
    }
  },

  // Delete notification
  deleteNotification: async (notificationId) => {
    try {
      console.log(`🗑️ Deleting notification ${notificationId}...`)
      
      const response = await unifiedApi.deleteNotification(notificationId)
      
      if (response.success) {
        console.log('✅ Notification deleted successfully')
        return {
          success: true,
          message: 'Notification deleted successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to delete notification')
      }
    } catch (error) {
      console.error('❌ Delete notification failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to delete notification'
      }
    }
  },

  // Archive notification
  archiveNotification: async (notificationId) => {
    try {
      console.log(`📦 Archiving notification ${notificationId}...`)
      
      const response = await unifiedApi.archiveNotification(notificationId)
      
      if (response.success) {
        console.log('✅ Notification archived successfully')
        return {
          success: true,
          data: response.data,
          message: 'Notification archived successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to archive notification')
      }
    } catch (error) {
      console.error('❌ Archive notification failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to archive notification'
      }
    }
  },

  // Get notification preferences
  getPreferences: async () => {
    try {
      console.log('⚙️ Fetching notification preferences...')
      
      const response = await unifiedApi.getNotificationPreferences()
      
      if (response.success) {
        console.log('✅ Notification preferences retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Notification preferences retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get notification preferences')
      }
    } catch (error) {
      console.error('❌ Get notification preferences failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get notification preferences'
      }
    }
  },

  // Update notification preferences
  updatePreferences: async (preferences) => {
    try {
      console.log('⚙️ Updating notification preferences...')
      
      const response = await unifiedApi.updateNotificationPreferences(preferences)
      
      if (response.success) {
        console.log('✅ Notification preferences updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'Notification preferences updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update notification preferences')
      }
    } catch (error) {
      console.error('❌ Update notification preferences failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update notification preferences'
      }
    }
  },

  // Get email settings
  getEmailSettings: async () => {
    try {
      console.log('📧 Fetching email settings...')
      
      const response = await unifiedApi.getEmailSettings()
      
      if (response.success) {
        console.log('✅ Email settings retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Email settings retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get email settings')
      }
    } catch (error) {
      console.error('❌ Get email settings failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get email settings'
      }
    }
  },

  // Update email settings
  updateEmailSettings: async (emailSettings) => {
    try {
      console.log('📧 Updating email settings...')
      
      const response = await unifiedApi.updateEmailSettings(emailSettings)
      
      if (response.success) {
        console.log('✅ Email settings updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'Email settings updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update email settings')
      }
    } catch (error) {
      console.error('❌ Update email settings failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update email settings'
      }
    }
  },

  // Get push notification settings
  getPushSettings: async () => {
    try {
      console.log('📱 Fetching push notification settings...')
      
      const response = await unifiedApi.getPushSettings()
      
      if (response.success) {
        console.log('✅ Push notification settings retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Push notification settings retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get push notification settings')
      }
    } catch (error) {
      console.error('❌ Get push notification settings failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get push notification settings'
      }
    }
  },

  // Update push notification settings
  updatePushSettings: async (pushSettings) => {
    try {
      console.log('📱 Updating push notification settings...')
      
      const response = await unifiedApi.updatePushSettings(pushSettings)
      
      if (response.success) {
        console.log('✅ Push notification settings updated successfully')
        return {
          success: true,
          data: response.data,
          message: 'Push notification settings updated successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to update push notification settings')
      }
    } catch (error) {
      console.error('❌ Update push notification settings failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to update push notification settings'
      }
    }
  },

  // Get budget alert settings
  getBudgetAlertSettings: async () => {
    try {
      console.log('💰 Fetching budget alert settings...')
      
      const response = await unifiedApi.getBudgetAlertSettings()
      
      if (response.success) {
        console.log('✅ Budget alert settings retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Budget alert settings retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get budget alert settings')
      }
    } catch (error) {
      console.error('❌ Get budget alert settings failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get budget alert settings'
      }
    }
  },

  // Update budget alert settings
  updateBudgetAlertSettings: async (alertSettings) => {
    try {
      console.log('💰 Updating budget alert settings...')
      
      const response = await unifiedApi.updateBudgetAlertSettings(alertSettings)
      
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

  // Send test notification
  sendTestNotification: async (testData) => {
    try {
      console.log('📧 Sending test notification...')
      
      const response = await unifiedApi.sendTestNotification(testData)
      
      if (response.success) {
        console.log('✅ Test notification sent successfully')
        return {
          success: true,
          data: response.data,
          message: 'Test notification sent successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to send test notification')
      }
    } catch (error) {
      console.error('❌ Send test notification failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to send test notification'
      }
    }
  },

  // Get notification statistics
  getStatistics: async (filters = {}) => {
    try {
      console.log('📊 Fetching notification statistics...')
      
      const response = await unifiedApi.getNotificationStatistics(filters)
      
      if (response.success) {
        console.log('✅ Notification statistics retrieved successfully')
        return {
          success: true,
          data: response.data,
          message: 'Notification statistics retrieved successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to get notification statistics')
      }
    } catch (error) {
      console.error('❌ Get notification statistics failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to get notification statistics'
      }
    }
  },

  // Create notification
  createNotification: async (notificationData) => {
    try {
      console.log('📢 Creating notification...')
      
      const response = await unifiedApi.createNotification(notificationData)
      
      if (response.success) {
        console.log('✅ Notification created successfully')
        return {
          success: true,
          data: response.data,
          message: 'Notification created successfully'
        }
      } else {
        throw new Error(response.error || 'Failed to create notification')
      }
    } catch (error) {
      console.error('❌ Create notification failed:', error)
      return {
        success: false,
        error: error.message,
        message: 'Failed to create notification'
      }
    }
  },

  // Get available notification types
  getNotificationTypes: () => {
    return [
      { value: 'budget_alert', label: 'Budget Alert', description: 'Budget threshold notifications' },
      { value: 'expense_reminder', label: 'Expense Reminder', description: 'Daily expense tracking reminders' },
      { value: 'weekly_report', label: 'Weekly Report', description: 'Weekly spending summary' },
      { value: 'monthly_report', label: 'Monthly Report', description: 'Monthly financial summary' },
      { value: 'account_update', label: 'Account Update', description: 'Account and profile changes' },
      { value: 'security_alert', label: 'Security Alert', description: 'Security and login notifications' },
      { value: 'goal_achievement', label: 'Goal Achievement', description: 'Financial goal milestones' },
      { value: 'tip_notification', label: 'AI Tips', description: 'Smart spending insights' },
    ]
  },

  // Get notification priorities
  getNotificationPriorities: () => {
    return [
      { value: 'low', label: 'Low', color: '#6b7280' },
      { value: 'medium', label: 'Medium', color: '#f59e0b' },
      { value: 'high', label: 'High', color: '#ef4444' },
      { value: 'urgent', label: 'Urgent', color: '#dc2626' },
    ]
  },

  // Format notification for display
  formatNotification: (notification) => {
    return {
      id: notification.id,
      title: notification.title,
      message: notification.message,
      type: notification.type,
      priority: notification.priority || 'medium',
      isRead: notification.isRead || false,
      createdAt: notification.createdAt,
      actionUrl: notification.actionUrl,
      metadata: notification.metadata || {},
      formattedDate: notificationService.formatDate(notification.createdAt),
      icon: notificationService.getNotificationIcon(notification.type),
      color: notificationService.getNotificationColor(notification.priority),
    }
  },

  // Get notification icon by type
  getNotificationIcon: (type) => {
    const icons = {
      budget_alert: '💰',
      expense_reminder: '📝',
      weekly_report: '📊',
      monthly_report: '📈',
      account_update: '👤',
      security_alert: '🔒',
      goal_achievement: '🎯',
      tip_notification: '💡',
    }
    return icons[type] || '📢'
  },

  // Get notification color by priority
  getNotificationColor: (priority) => {
    const colors = {
      low: '#6b7280',
      medium: '#f59e0b',
      high: '#ef4444',
      urgent: '#dc2626',
    }
    return colors[priority] || '#6b7280'
  },

  // Format date for display
  formatDate: (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now - date
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) {
      const hours = Math.floor(diff / (1000 * 60 * 60))
      if (hours === 0) {
        const minutes = Math.floor(diff / (1000 * 60))
        return minutes <= 1 ? 'Just now' : `${minutes} minutes ago`
      }
      return `${hours} hour${hours === 1 ? '' : 's'} ago`
    } else if (days === 1) {
      return 'Yesterday'
    } else if (days < 7) {
      return `${days} days ago`
    } else {
      return date.toLocaleDateString()
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await unifiedApi.get('notification', '/actuator/health')
      
      return {
        success: response.success,
        data: response.data || { status: 'UP' },
        status: response.data?.status || 'UP'
      }
    } catch (error) {
      console.error('❌ Notification service health check failed:', error)
      return {
        success: false,
        error: error.message,
        status: 'DOWN'
      }
    }
  }
}

