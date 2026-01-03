import { useState, useEffect, useCallback, useRef } from 'react'
import { expenseService } from '../services/expenseService'

export const useRealtimeExpenses = (interval = 30000) => {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastUpdate, setLastUpdate] = useState(null)
  const [isConnected, setIsConnected] = useState(false)
  
  const intervalRef = useRef(null)
  const isManualUpdate = useRef(false)

  const fetchExpenses = useCallback(async (showLoading = false) => {
    try {
      if (showLoading) setLoading(true)
      setError(null)
      
      const data = await expenseService.getExpenses(0, 20) // Get recent expenses
      setExpenses(data.content || data.data || [])
      setLastUpdate(new Date())
      setIsConnected(true)
      
    } catch (err) {
      console.error('Error fetching real-time expenses:', err)
      setError('Failed to fetch latest expenses')
      setIsConnected(false)
    } finally {
      if (showLoading) setLoading(false)
    }
  }, [])

  // Initial fetch
  useEffect(() => {
    fetchExpenses(true)
  }, [fetchExpenses])

  // Set up polling for real-time updates
  useEffect(() => {
    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    // Only set up polling if interval > 0 (0 means disabled)
    if (interval > 0) {
      intervalRef.current = setInterval(() => {
        if (!isManualUpdate.current) {
          fetchExpenses(false)
        }
        isManualUpdate.current = false
      }, interval)
    }

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [fetchExpenses, interval])

  // Manual refresh function
  const refresh = useCallback(() => {
    isManualUpdate.current = true
    fetchExpenses(true)
  }, [fetchExpenses])

  // Add new expense and trigger refresh
  const addExpense = useCallback(async (expenseData) => {
    try {
      const newExpense = await expenseService.createExpense(expenseData)
      
      // Trigger immediate refresh to get updated list
      isManualUpdate.current = true
      await fetchExpenses(false)
      
      return newExpense
    } catch (error) {
      console.error('Error adding expense:', error)
      throw error
    }
  }, [fetchExpenses])

  // Update expense and trigger refresh
  const updateExpense = useCallback(async (id, expenseData) => {
    try {
      const updatedExpense = await expenseService.updateExpense(id, expenseData)
      
      // Trigger immediate refresh to get updated list
      isManualUpdate.current = true
      await fetchExpenses(false)
      
      return updatedExpense
    } catch (error) {
      console.error('Error updating expense:', error)
      throw error
    }
  }, [fetchExpenses])

  // Delete expense and trigger refresh
  const deleteExpense = useCallback(async (id) => {
    try {
      await expenseService.deleteExpense(id)
      
      // Trigger immediate refresh to get updated list
      isManualUpdate.current = true
      await fetchExpenses(false)
      
      return true
    } catch (error) {
      console.error('Error deleting expense:', error)
      throw error
    }
  }, [fetchExpenses])

  return {
    expenses,
    loading,
    error,
    lastUpdate,
    isConnected,
    refresh,
    addExpense,
    updateExpense,
    deleteExpense,
    fetchExpenses
  }
}
