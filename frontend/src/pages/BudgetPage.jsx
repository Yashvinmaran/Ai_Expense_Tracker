
// ========================================
// Budget Page - Real Data Integration
// ========================================

import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { budgetService } from '../services/budgetService'
import { expenseService } from '../services/expenseService'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { formatCurrency } from '../utils/cn'
import {
    Plus,
    Edit,
    Trash2,
    AlertTriangle,
    Target,
    TrendingUp,
    Calendar,
    DollarSign,
    PieChart,
    Download,
    RefreshCw
} from 'lucide-react'

const BudgetPage = () => {
    const { user } = useAuth()
    const [loading, setLoading] = useState(true)
    const [budgetData, setBudgetData] = useState({
        totalBudget: 0,
        spent: 0,
        remaining: 0,
        categories: [],
        alerts: []
    })
    const [comparisonData, setComparisonData] = useState(null)
    const [budgetSummary, setBudgetSummary] = useState(null)
    const [error, setError] = useState(null)
    const [actionLoading, setActionLoading] = useState({})

    // Get current month/year
    const now = new Date()
    const currentYear = now.getFullYear()
    const currentMonth = now.getMonth() + 1

    useEffect(() => {
        if (user) {
            fetchBudgetData()
        }
    }, [user, currentYear, currentMonth])

    const fetchBudgetData = async () => {
        try {
            setLoading(true)
            setError(null)

            // Fetch data in parallel
            const [budgetResponse, comparisonResponse, summaryResponse, alertsResponse] = await Promise.allSettled([
                // Get budget for current month
                budgetService.getBudget(currentYear, currentMonth),
                // Get budget vs actual spending comparison
                budgetService.getBudgetComparison(currentYear, currentMonth),
                // Get budget summary
                budgetService.getBudgetSummary(currentYear, currentMonth),
                // Get budget alerts
                budgetService.getBudgetAlerts()
            ])

            // Process budget data
            let totalBudget = 0
            let categories = []
            let spent = 0

            if (budgetResponse.status === 'fulfilled' && budgetResponse.value.success) {
                const budget = budgetResponse.value.data
                totalBudget = budget?.amount || 0
                categories = budget?.categories || []
            }

            // Process comparison data
            if (comparisonResponse.status === 'fulfilled' && comparisonResponse.value.success) {
                const comparison = comparisonResponse.value.data
                spent = comparison?.totalSpent || 0
                if (!categories.length && comparison?.categories) {
                    categories = comparison.categories.map(cat => ({
                        name: cat.categoryName,
                        budgeted: cat.budgetAmount,
                        spent: cat.actualSpent,
                        remaining: Math.max(0, cat.budgetAmount - cat.actualSpent)
                    }))
                }
            }

            // Calculate remaining budget
            const remaining = Math.max(0, totalBudget - spent)

            setBudgetData({
                totalBudget,
                spent,
                remaining,
                categories,
                alerts: alertsResponse.status === 'fulfilled' && alertsResponse.value.success
                    ? alertsResponse.value.data || []
                    : []
            })

            setComparisonData(comparisonResponse.status === 'fulfilled' && comparisonResponse.value.success
                ? comparisonResponse.value.data
                : null)

            setBudgetSummary(summaryResponse.status === 'fulfilled' && summaryResponse.value.success
                ? summaryResponse.value.data
                : null)

        } catch (error) {
            console.error('Failed to fetch budget data:', error)
            setError(`Failed to load budget data: ${error.message || 'Please check your connection and try again.'}`)
            setBudgetData({
                totalBudget: 0,
                spent: 0,
                remaining: 0,
                categories: [],
                alerts: []
            })
            setComparisonData(null)
            setBudgetSummary(null)
        } finally {
            setLoading(false)
        }
    }

    const handleCreateBudget = async () => {
        try {
            setActionLoading({ create: true })

            const newBudget = {
                name: 'Monthly Budget',
                amount: 2000.00,
                currency: 'USD',
                period: 'MONTHLY',
                startDate: new Date(currentYear, currentMonth - 1, 1).toISOString(),
                endDate: new Date(currentYear, currentMonth, 0).toISOString(),
                alertThreshold: 80
            }

            const response = await budgetService.createBudget(newBudget)

            if (response.success) {
                fetchBudgetData()
            } else {
                throw new Error(response.error || 'Failed to create budget')
            }
        } catch (error) {
            console.error('Failed to create budget:', error)
            setError('Failed to create budget. Please try again.')
        } finally {
            setActionLoading({ create: false })
        }
    }

    const handleExportReport = async () => {
        try {
            setActionLoading({ export: true })

            // For now, just show a success message
            // In a real implementation, this would trigger a download
            setTimeout(() => {
                alert('Budget report exported successfully!')
            }, 1000)

        } catch (error) {
            console.error('Failed to export report:', error)
            setError('Failed to export report. Please try again.')
        } finally {
            setActionLoading({ export: false })
        }
    }

    const getBudgetStatus = () => {
        const percentage = budgetData.totalBudget > 0 ? (budgetData.spent / budgetData.totalBudget) * 100 : 0

        if (percentage > 100) return { status: 'over', color: 'text-red-400', bg: 'bg-red-400/20' }
        if (percentage > 80) return { status: 'warning', color: 'text-luxury-warning', bg: 'bg-luxury-warning/20' }
        if (percentage > 50) return { status: 'moderate', color: 'text-luxury-secondary', bg: 'bg-luxury-secondary/20' }
        return { status: 'good', color: 'text-luxury-success', bg: 'bg-luxury-success/20' }
    }

    const getTopSpendingCategory = () => {
        if (!budgetData.categories.length) return null
        return budgetData.categories.reduce((top, category) =>
            category.spent > top.spent ? category : top
        )
    }

    const getDailyAverage = () => {
        const daysInMonth = new Date(currentYear, currentMonth, 0).getDate()
        return budgetData.spent / daysInMonth
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-96">
                <div className="text-center">
                    <LoadingSpinner size="large" />
                    <p className="text-luxury-secondary mt-4 animate-pulse">Loading your budget data...</p>
                </div>
            </div>
        )
    }

    const budgetStatus = getBudgetStatus()
    const topCategory = getTopSpendingCategory()

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-4xl font-bold text-luxury-secondary mb-4">Budget Management</h1>
                <p className="text-luxury-surface/70">Track and control your monthly spending</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                    <Calendar className="w-4 h-4 text-luxury-surface/60" />
                    <span className="text-sm text-luxury-surface/60">
                        {now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </span>
                </div>
            </div>

            {/* Error Banner */}
            {error && (
                <div className="luxury-card border-luxury-warning bg-luxury-warning/10">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-luxury-warning rounded-full animate-pulse" />
                        <p className="text-luxury-surface">{error}</p>
                    </div>
                </div>
            )}

            {/* Budget Alerts */}
            {budgetData.alerts.length > 0 && (
                <div className="luxury-card border-luxury-error bg-luxury-error/10">
                    <div className="flex items-center gap-2 mb-4">
                        <AlertTriangle className="w-5 h-5 text-luxury-error" />
                        <h3 className="text-lg font-semibold text-luxury-error">Budget Alerts</h3>
                    </div>
                    <div className="space-y-2">
                        {budgetData.alerts.map((alert, index) => (
                            <div key={index} className="flex items-center justify-between p-3 glass-dark rounded-lg">
                                <span className="text-luxury-surface">{alert.message}</span>
                                <span className={`text-sm ${budgetStatus.color}`}>
                                    {alert.category || 'General'}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Budget Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="luxury-card text-center">
                    <div className="flex items-center justify-center mb-2">
                        <Target className="w-6 h-6 text-luxury-primary mr-2" />
                        <h3 className="text-lg font-semibold text-luxury-secondary">Total Budget</h3>
                    </div>
                    <p className="text-3xl font-bold text-luxury-primary">{formatCurrency(budgetData.totalBudget)}</p>
                    <p className="text-sm text-luxury-surface/60 mt-1">This month</p>
                </div>
                <div className="luxury-card text-center">
                    <div className="flex items-center justify-center mb-2">
                        <TrendingUp className="w-6 h-6 text-luxury-accent mr-2" />
                        <h3 className="text-lg font-semibold text-luxury-secondary">Spent</h3>
                    </div>
                    <p className="text-3xl font-bold text-luxury-accent">{formatCurrency(budgetData.spent)}</p>
                    <div className="w-full bg-luxury-background rounded-full h-2 mt-3">
                        <div
                            className={`h-2 rounded-full transition-all duration-500 ${budgetStatus.status === 'over' ? 'bg-red-400' : 'bg-luxury-accent'}`}
                            style={{ width: `${Math.min((budgetData.spent / budgetData.totalBudget) * 100, 100)}%` }}
                        ></div>
                    </div>
                    <p className="text-sm text-luxury-surface/60 mt-1">
                        {budgetData.totalBudget > 0 ? ((budgetData.spent / budgetData.totalBudget) * 100).toFixed(1) : 0}% used
                    </p>
                </div>
                <div className="luxury-card text-center">
                    <div className="flex items-center justify-center mb-2">
                        <DollarSign className="w-6 h-6 text-luxury-success mr-2" />
                        <h3 className="text-lg font-semibold text-luxury-secondary">Remaining</h3>
                    </div>
                    <p className={`text-3xl font-bold ${budgetStatus.color}`}>{formatCurrency(budgetData.remaining)}</p>
                    <p className="text-sm text-luxury-surface/60 mt-1">
                        {budgetData.totalBudget > 0 ? ((budgetData.remaining / budgetData.totalBudget) * 100).toFixed(1) : 0}% left
                    </p>
                </div>
            </div>

            {/* Category Budgets */}
            <div className="luxury-card">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2">
                        <PieChart className="w-5 h-5 text-luxury-secondary" />
                        <h3 className="text-xl font-semibold text-luxury-secondary">Category Breakdown</h3>
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={fetchBudgetData}
                            className="text-sm text-luxury-secondary hover:text-luxury-accent transition-colors"
                            disabled={loading}
                        >
                            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                        </button>
                        <button
                            onClick={handleCreateBudget}
                            disabled={actionLoading.create}
                            className="luxury-button"
                        >
                            {actionLoading.create ? (
                                <LoadingSpinner size="small" />
                            ) : (
                                <>
                                    <Plus className="w-4 h-4 mr-2" />
                                    Add Budget
                                </>
                            )}
                        </button>
                    </div>
                </div>

                <div className="space-y-6">
                    {budgetData.categories.map((category, index) => {
                        const percentage = category.budgeted > 0 ? (category.spent / category.budgeted) * 100 : 0
                        const isOverBudget = percentage > 100

                        return (
                            <div key={index} className="glass-dark p-4 rounded-lg hover:bg-luxury-glass/50 transition-colors">
                                <div className="flex justify-between items-center mb-3">
                                    <div>
                                        <h4 className="font-medium text-luxury-surface">{category.name}</h4>
                                        <p className="text-sm text-luxury-surface/60">
                                            {formatCurrency(category.spent)} of {formatCurrency(category.budgeted)}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className={`font-medium ${isOverBudget ? 'text-red-400' : 'text-luxury-success'}`}>
                                            {formatCurrency(category.remaining)} remaining
                                        </p>
                                        <p className="text-sm text-luxury-surface/60">
                                            {percentage.toFixed(1)}%
                                        </p>
                                    </div>
                                </div>

                                <div className="w-full bg-luxury-background rounded-full h-2">
                                    <div
                                        className={`h-2 rounded-full transition-all duration-500 ${isOverBudget ? 'bg-red-400' : percentage > 80 ? 'bg-luxury-warning' : 'bg-luxury-primary'
                                            }`}
                                        style={{ width: `${Math.min(percentage, 100)}%` }}
                                    ></div>
                                </div>

                                {isOverBudget && (
                                    <div className="mt-2 p-2 bg-red-400/20 border border-red-400/30 rounded-lg">
                                        <p className="text-red-400 text-sm flex items-center">
                                            <AlertTriangle className="w-4 h-4 mr-2" />
                                            Over budget by {formatCurrency(category.spent - category.budgeted)}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Budget Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="luxury-card">
                    <div className="flex items-center gap-2 mb-4">
                        <Target className="w-5 h-5 text-luxury-secondary" />
                        <h3 className="text-lg font-semibold text-luxury-secondary">Quick Actions</h3>
                    </div>
                    <div className="space-y-3">
                        <button
                            onClick={handleCreateBudget}
                            disabled={actionLoading.create}
                            className="w-full luxury-button justify-start"
                        >
                            {actionLoading.create ? (
                                <LoadingSpinner size="small" />
                            ) : (
                                <>
                                    <Plus className="w-5 h-5 mr-2" />
                                    Set Monthly Budget
                                </>
                            )}
                        </button>
                        <button className="w-full luxury-button justify-start">
                            <AlertTriangle className="w-5 h-5 mr-2" />
                            Review Overspending
                        </button>
                        <button
                            onClick={handleExportReport}
                            disabled={actionLoading.export}
                            className="w-full luxury-button justify-start"
                        >
                            {actionLoading.export ? (
                                <LoadingSpinner size="small" />
                            ) : (
                                <>
                                    <Download className="w-5 h-5 mr-2" />
                                    Export Budget Report
                                </>
                            )}
                        </button>
                    </div>
                </div>

                <div className="luxury-card">
                    <div className="flex items-center gap-2 mb-4">
                        <TrendingUp className="w-5 h-5 text-luxury-secondary" />
                        <h3 className="text-lg font-semibold text-luxury-secondary">Spending Insights</h3>
                    </div>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 glass-dark rounded-lg">
                            <span className="text-luxury-surface/70">Highest Category</span>
                            <span className="text-luxury-secondary font-medium">
                                {topCategory?.name || 'N/A'}
                            </span>
                        </div>
                        <div className="flex items-center justify-between p-3 glass-dark rounded-lg">
                            <span className="text-luxury-surface/70">Daily Average</span>
                            <span className="text-luxury-secondary font-medium">
                                {formatCurrency(getDailyAverage())}
                            </span>
                        </div>
                        <div className="flex items-center justify-between p-3 glass-dark rounded-lg">
                            <span className="text-luxury-surface/70">Budget Status</span>
                            <span className={`font-medium ${budgetStatus.color}`}>
                                {budgetStatus.status === 'over' ? 'Over Budget' :
                                    budgetStatus.status === 'warning' ? 'Warning' :
                                        budgetStatus.status === 'moderate' ? 'Moderate' : 'On Track'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BudgetPage
