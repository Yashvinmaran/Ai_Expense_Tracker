
import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { fetchDashboardData } from '../data/dashboardSampleData'
import { unifiedApi } from '../services/unifiedApi'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { formatCurrency } from '../utils/cn'
import { TrendingUp, TrendingDown, DollarSign, Target, PieChart, Wallet } from 'lucide-react'

const DashboardPage = () => {
    const { user } = useAuth()
    const [loading, setLoading] = useState(true)
    const [dashboardData, setDashboardData] = useState({
        totalSpend: 0,
        todaySpend: 0,
        budgetUsedPercent: 0,
        categories: [],
        monthlyTrend: [],
        aiTips: [],
        recentExpenses: []
    })
    const [error, setError] = useState(null)

    useEffect(() => {
        if (user) {
            fetchDashboardDataDynamic()
        }
    }, [user])

    const fetchDashboardDataDynamic = async () => {
        try {
            setLoading(true)
            setError(null)

            // Use the new dynamic dashboard data service
            const data = await fetchDashboardData('month')

            if (data.error) {
                setError(`Backend connection issue: ${data.error}`)
            }

            setDashboardData(data)

        } catch (error) {
            console.error('Dashboard data fetch failed:', error)
            setError(`Failed to load dashboard data: ${error.message || 'Please check your connection and try again.'}`)

            // Reset to safe defaults
            setDashboardData({
                totalSpend: 0,
                todaySpend: 0,
                budgetUsedPercent: 0,
                categories: [],
                monthlyTrend: [],
                aiTips: [
                    { emoji: "⚠️", text: "Unable to connect to backend services. Please check your internet connection." }
                ],
                recentExpenses: []
            })
        } finally {
            setLoading(false)
        }
    }

    // Calculate stats from dashboard data
    const calculateStats = () => {
        const monthlyBudget = dashboardData.totalSpend * 1.5 
        const savings = Math.max(0, monthlyBudget - dashboardData.totalSpend)

        return {
            totalExpenses: dashboardData.totalSpend,
            monthlyBudget: monthlyBudget,
            categories: dashboardData.categories.length,
            savings: savings,
            recentExpenses: dashboardData.recentExpenses
        }
    }

    const stats = calculateStats()

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        const now = new Date()
        const diffTime = Math.abs(now - date)
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

        if (diffDays === 0) return 'Today'
        if (diffDays === 1) return 'Yesterday'
        if (diffDays < 7) return `${diffDays} days ago`
        return date.toLocaleDateString()
    }

    const getCategoryColor = (categoryName) => {
        const colors = {
            'Food & Dining': 'bg-luxury-primary/20',
            'Transportation': 'bg-luxury-accent/20',
            'Shopping': 'bg-luxury-warning/20',
            'Entertainment': 'bg-luxury-success/20',
            'Bills & Utilities': 'bg-luxury-error/20',
            'Healthcare': 'bg-purple-500/20',
            'Travel': 'bg-blue-500/20',
            'Other': 'bg-gray-500/20'
        }
        return colors[categoryName] || 'bg-luxury-surface/20'
    }

    const getCategoryIcon = (categoryName) => {
        const icons = {
            'Food & Dining': '🍽️',
            'Transportation': '🚗',
            'Shopping': '🛍️',
            'Entertainment': '🎬',
            'Bills & Utilities': '⚡',
            'Healthcare': '🏥',
            'Travel': '✈️',
            'Other': '📝'
        }
        return icons[categoryName] || '💰'
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-96">
                <div className="text-center">
                    <LoadingSpinner size="large" />
                    <p className="text-luxury-secondary mt-4 animate-pulse">Loading your dashboard...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-4xl font-bold text-luxury-secondary mb-4">Dashboard</h1>
                <p className="text-luxury-surface/70">Welcome back, {user?.name || user?.email}! Here's your financial overview.</p>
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

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="luxury-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Total Expenses</p>
                            <p className="text-2xl font-bold text-luxury-secondary">{formatCurrency(stats.totalExpenses)}</p>
                            <p className="text-xs text-luxury-surface/50 mt-1">This month</p>
                        </div>
                        <div className="w-12 h-12 bg-luxury-secondary/20 rounded-full flex items-center justify-center">
                            <DollarSign className="w-6 h-6 text-luxury-secondary" />
                        </div>
                    </div>
                </div>

                <div className="luxury-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Monthly Budget</p>
                            <p className="text-2xl font-bold text-luxury-primary">{formatCurrency(stats.monthlyBudget)}</p>
                            <p className="text-xs text-luxury-surface/50 mt-1">
                                {((stats.totalExpenses / stats.monthlyBudget) * 100).toFixed(1)}% used
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-luxury-primary/20 rounded-full flex items-center justify-center">
                            <Target className="w-6 h-6 text-luxury-primary" />
                        </div>
                    </div>
                </div>

                <div className="luxury-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Categories</p>
                            <p className="text-2xl font-bold text-luxury-accent">{stats.categories}</p>
                            <p className="text-xs text-luxury-surface/50 mt-1">Active categories</p>
                        </div>
                        <div className="w-12 h-12 bg-luxury-accent/20 rounded-full flex items-center justify-center">
                            <PieChart className="w-6 h-6 text-luxury-accent" />
                        </div>
                    </div>
                </div>

                <div className="luxury-card">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Savings</p>
                            <p className="text-2xl font-bold text-luxury-success">{formatCurrency(stats.savings)}</p>
                            <p className="text-xs text-luxury-surface/50 mt-1">Remaining budget</p>
                        </div>
                        <div className="w-12 h-12 bg-luxury-success/20 rounded-full flex items-center justify-center">
                            <Wallet className="w-6 h-6 text-luxury-success" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="luxury-card">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-luxury-secondary">Recent Activity</h3>
                    <button
                        onClick={fetchDashboardDataDynamic}
                        disabled={loading}
                        className="text-sm text-luxury-secondary hover:text-luxury-accent transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Loading...' : 'Refresh'}
                    </button>
                </div>

                {dashboardData.recentExpenses.length > 0 ? (
                    <div className="space-y-4">
                        {dashboardData.recentExpenses.map((expense) => (
                            <div key={expense.id} className="flex items-center justify-between p-4 glass-dark rounded-lg hover:bg-luxury-glass/50 transition-colors">
                                <div className="flex items-center space-x-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getCategoryColor(expense.category?.name)}`}>
                                        <span className="text-lg">
                                            {getCategoryIcon(expense.category?.name)}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="font-medium text-luxury-surface">{expense.title}</p>
                                        <p className="text-sm text-luxury-surface/60">{expense.category?.name || 'Uncategorized'}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium text-luxury-surface">-{formatCurrency(expense.amount)}</p>
                                    <p className="text-sm text-luxury-surface/60">{formatDate(expense.expenseDate)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <Wallet className="w-12 h-12 text-luxury-surface/30 mx-auto mb-4" />
                        <p className="text-luxury-surface/60">No recent expenses found</p>
                        <p className="text-sm text-luxury-surface/40">Start tracking your expenses to see them here</p>
                    </div>
                )}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="luxury-card">
                    <h4 className="text-lg font-semibold text-luxury-secondary mb-4">Budget Overview</h4>
                    <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-luxury-surface/60">Spent</span>
                            <span className="text-luxury-surface">{formatCurrency(stats.totalExpenses)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-luxury-surface/60">Budget</span>
                            <span className="text-luxury-surface">{formatCurrency(stats.monthlyBudget)}</span>
                        </div>
                        <div className="w-full bg-luxury-surface/20 rounded-full h-2">
                            <div
                                className="bg-luxury-secondary h-2 rounded-full transition-all duration-500"
                                style={{ width: `${Math.min((stats.totalExpenses / stats.monthlyBudget) * 100, 100)}%` }}
                            />
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-luxury-surface/60">Remaining</span>
                            <span className="text-luxury-success">{formatCurrency(stats.savings)}</span>
                        </div>
                    </div>
                </div>

                <div className="luxury-card">
                    <h4 className="text-lg font-semibold text-luxury-secondary mb-4">Spending Insights</h4>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <TrendingUp className="w-4 h-4 text-luxury-success" />
                            <span className="text-sm text-luxury-surface">You're under budget! Great job!</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <PieChart className="w-4 h-4 text-luxury-accent" />
                            <span className="text-sm text-luxury-surface">{stats.categories} categories active</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Target className="w-4 h-4 text-luxury-secondary" />
                            <span className="text-sm text-luxury-surface">
                                {((stats.totalExpenses / stats.monthlyBudget) * 100).toFixed(1)}% of budget used
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DashboardPage
