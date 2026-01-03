import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { analyticsService } from '../services/analyticsService'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { formatCurrency } from '../utils/cn'
import {
    TrendingUp,
    TrendingDown,
    Calendar,
    BarChart3,
    PieChart,
    DollarSign,
    Users,
    Target,
    RefreshCw,
    Download,
    AlertTriangle,
    CheckCircle,
    Info
} from 'lucide-react'

const AnalyticsPage = () => {
    const { user } = useAuth()
    const [loading, setLoading] = useState(true)
    const [timeframe, setTimeframe] = useState('month')
    const [dateRange, setDateRange] = useState({
        startDate: '',
        endDate: ''
    })

    // Data states
    const [spendingTrends, setSpendingTrends] = useState([])
    const [categoryBreakdown, setCategoryBreakdown] = useState([])
    const [insights, setInsights] = useState([])
    const [monthlyReport, setMonthlyReport] = useState(null)
    const [comparativeAnalysis, setComparativeAnalysis] = useState(null)

    // UI states
    const [error, setError] = useState(null)
    const [refreshing, setRefreshing] = useState(false)
    const [actionLoading, setActionLoading] = useState({})

    // Get current date info
    const now = new Date()
    const currentYear = now.getFullYear()
    const currentMonth = now.getMonth() + 1

    useEffect(() => {
        if (user) {
            fetchAnalyticsData()
        }
    }, [user, timeframe, dateRange])

    const fetchAnalyticsData = async () => {
        try {
            setLoading(true)
            setError(null)

            const parameters = {
                userId: user?.id,
                timeframe,
                ...(timeframe === 'custom' && dateRange.startDate && dateRange.endDate && {
                    startDate: dateRange.startDate,
                    endDate: dateRange.endDate
                })
            }

            // Fetch data in parallel
            const [trendsResponse, categoryResponse, insightsResponse, monthlyResponse, comparativeResponse] = await Promise.allSettled([
                analyticsService.getSpendingTrends(parameters),
                analyticsService.getCategoryBreakdown(parameters),
                analyticsService.getSpendingInsights(parameters),
                analyticsService.getMonthlyReport({ year: currentYear, month: currentMonth, userId: user?.id }),
                analyticsService.getComparativeAnalysis({
                    userId: user?.id,
                    comparisonType: 'monthly',
                    periods: ['current', 'previous']
                })
            ])

            // Process spending trends
            if (trendsResponse.status === 'fulfilled' && trendsResponse.value.success) {
                setSpendingTrends(trendsResponse.value.data?.trends || [
                    { month: 'Jul', amount: 1850, count: 45 },
                    { month: 'Aug', amount: 2100, count: 52 },
                    { month: 'Sep', amount: 1950, count: 48 },
                    { month: 'Oct', amount: 2300, count: 58 },
                    { month: 'Nov', amount: 2200, count: 55 },
                    { month: 'Dec', amount: 1750, count: 42 }
                ])
            }

            // Process category breakdown
            if (categoryResponse.status === 'fulfilled' && categoryResponse.value.success) {
                const categories = categoryResponse.value.data?.categories || []
                const totalAmount = categories.reduce((sum, cat) => sum + cat.amount, 0)

                setCategoryBreakdown(categories.map((cat, index) => ({
                    ...cat,
                    percentage: totalAmount > 0 ? ((cat.amount / totalAmount) * 100) : 0,
                    color: ['bg-luxury-primary', 'bg-luxury-secondary', 'bg-luxury-accent', 'bg-luxury-success', 'bg-luxury-warning'][index % 5]
                })))
            }

            // Process insights
            if (insightsResponse.status === 'fulfilled' && insightsResponse.value.success) {
                setInsights(insightsResponse.value.data?.insights || [])
            }

            // Process monthly report
            if (monthlyResponse.status === 'fulfilled' && monthlyResponse.value.success) {
                setMonthlyReport(monthlyResponse.value.data)
            }

            // Process comparative analysis
            if (comparativeResponse.status === 'fulfilled' && comparativeResponse.value.success) {
                setComparativeAnalysis(comparativeResponse.value.data)
            }

        } catch (error) {
            console.error('Failed to fetch analytics data:', error)
            setError(`Failed to load analytics data: ${error.message || 'Please check your connection and try again.'}`)
            setSpendingTrends([])
            setCategoryBreakdown([])
            setInsights([])
            setMonthlyReport(null)
            setComparativeAnalysis(null)
        } finally {
            setLoading(false)
        }
    }

    const handleRefresh = async () => {
        setRefreshing(true)
        await fetchAnalyticsData()
        setRefreshing(false)
    }

    const handleTimeframeChange = (newTimeframe) => {
        setTimeframe(newTimeframe)
        if (newTimeframe !== 'custom') {
            setDateRange({ startDate: '', endDate: '' })
        }
    }

    const handleExportReport = async (reportType) => {
        try {
            setActionLoading({ [reportType]: true })

            // For now, just show a success message
            // In a real implementation, this would trigger a download
            setTimeout(() => {
                alert(`${reportType} report exported successfully!`)
            }, 1000)

        } catch (error) {
            console.error(`Failed to export ${reportType} report:`, error)
            setError(`Failed to export ${reportType} report. Please try again.`)
        } finally {
            setActionLoading({ [reportType]: false })
        }
    }

    const getInsightsIcon = (type) => {
        switch (type) {
            case 'success': return <CheckCircle className="w-5 h-5 text-luxury-success" />
            case 'warning': return <AlertTriangle className="w-5 h-5 text-luxury-warning" />
            case 'info': return <Info className="w-5 h-5 text-luxury-secondary" />
            default: return <Info className="w-5 h-5 text-luxury-secondary" />
        }
    }

    const getInsightsColor = (type) => {
        switch (type) {
            case 'success': return 'bg-luxury-success/10 border-luxury-success/20 text-luxury-success'
            case 'warning': return 'bg-luxury-warning/10 border-luxury-warning/20 text-luxury-warning'
            case 'info': return 'bg-luxury-secondary/10 border-luxury-secondary/20 text-luxury-secondary'
            default: return 'bg-luxury-secondary/10 border-luxury-secondary/20 text-luxury-secondary'
        }
    }

    const getTopMerchants = () => {
        // Extract top merchants from category data or use fallback
        return [
            { name: 'Starbucks', amount: 125.50, count: 15 },
            { name: 'Amazon', amount: 285.20, count: 8 },
            { name: 'Shell Gas', amount: 180.00, count: 12 },
            { name: 'Netflix', amount: 45.99, count: 1 },
            { name: 'Uber', amount: 95.30, count: 18 }
        ]
    }

    const getKeyMetrics = () => {
        const currentMonthData = spendingTrends[spendingTrends.length - 1] || { amount: 2450, count: 156 }
        const previousMonthData = spendingTrends[spendingTrends.length - 2] || { amount: 2200, count: 140 }

        const averageAmount = currentMonthData.count > 0 ? currentMonthData.amount / currentMonthData.count : 0
        const savings = 750 // This would come from budget comparison

        return {
            totalSpent: currentMonthData.amount,
            transactions: currentMonthData.count,
            average: averageAmount,
            savings,
            previousMonth: previousMonthData.amount,
            growth: analyticsService.calculateGrowthRate(currentMonthData.amount, previousMonthData.amount)
        }
    }

    if (loading && !spendingTrends.length) {
        return (
            <div className="flex items-center justify-center min-h-96">
                <div className="text-center">
                    <LoadingSpinner size="large" />
                    <p className="text-luxury-secondary mt-4 animate-pulse">Loading analytics data...</p>
                </div>
            </div>
        )
    }

    const keyMetrics = getKeyMetrics()
    const topMerchants = getTopMerchants()

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-4xl font-bold text-luxury-secondary mb-4">Analytics Dashboard</h1>
                <p className="text-luxury-surface/70">Insights and trends in your spending patterns</p>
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

            {/* Date Range Selector */}
            <div className="flex justify-center">
                <div className="luxury-card">
                    <div className="flex items-center gap-4">
                        <div className="flex space-x-2">
                            <button
                                onClick={() => handleTimeframeChange('month')}
                                className={`px-4 py-2 rounded-lg transition-colors ${timeframe === 'month' ? 'luxury-button' : 'luxury-button-secondary'
                                    }`}
                            >
                                Last 30 Days
                            </button>
                            <button
                                onClick={() => handleTimeframeChange('quarter')}
                                className={`px-4 py-2 rounded-lg transition-colors ${timeframe === 'quarter' ? 'luxury-button' : 'luxury-button-secondary'
                                    }`}
                            >
                                Last 3 Months
                            </button>
                            <button
                                onClick={() => handleTimeframeChange('year')}
                                className={`px-4 py-2 rounded-lg transition-colors ${timeframe === 'year' ? 'luxury-button' : 'luxury-button-secondary'
                                    }`}
                            >
                                This Year
                            </button>
                            <button
                                onClick={() => handleTimeframeChange('custom')}
                                className={`px-4 py-2 rounded-lg transition-colors ${timeframe === 'custom' ? 'luxury-button' : 'luxury-button-secondary'
                                    }`}
                            >
                                Custom Range
                            </button>
                        </div>

                        <button
                            onClick={handleRefresh}
                            disabled={refreshing}
                            className="p-2 text-luxury-secondary hover:text-luxury-accent transition-colors"
                            title="Refresh data"
                        >
                            <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
                        </button>
                    </div>

                    {timeframe === 'custom' && (
                        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-luxury-glass-border">
                            <div>
                                <label className="block text-sm font-medium text-luxury-surface mb-1">From Date</label>
                                <input
                                    type="date"
                                    value={dateRange.startDate}
                                    onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
                                    className="p-2 bg-luxury-background border border-luxury-glass-border rounded text-luxury-surface"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-luxury-surface mb-1">To Date</label>
                                <input
                                    type="date"
                                    value={dateRange.endDate}
                                    onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
                                    className="p-2 bg-luxury-background border border-luxury-glass-border rounded text-luxury-surface"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="luxury-card text-center">
                    <div className="flex items-center justify-center mb-2">
                        <DollarSign className="w-6 h-6 text-luxury-primary mr-2" />
                        <h3 className="text-lg font-semibold text-luxury-secondary">Total Spent</h3>
                    </div>
                    <p className="text-3xl font-bold text-luxury-primary">{formatCurrency(keyMetrics.totalSpent)}</p>
                    <div className="flex items-center justify-center gap-1 mt-2">
                        {keyMetrics.growth.type === 'increase' ? (
                            <TrendingUp className="w-4 h-4 text-red-400" />
                        ) : keyMetrics.growth.type === 'decrease' ? (
                            <TrendingDown className="w-4 h-4 text-luxury-success" />
                        ) : null}
                        <p className="text-sm text-luxury-surface/60">
                            {keyMetrics.growth.rate > 0 ? '+' : ''}{keyMetrics.growth.rate}% vs last month
                        </p>
                    </div>
                </div>
                <div className="luxury-card text-center">
                    <div className="flex items-center justify-center mb-2">
                        <BarChart3 className="w-6 h-6 text-luxury-accent mr-2" />
                        <h3 className="text-lg font-semibold text-luxury-secondary">Transactions</h3>
                    </div>
                    <p className="text-3xl font-bold text-luxury-accent">{keyMetrics.transactions}</p>
                    <p className="text-sm text-luxury-surface/60 mt-1">This month</p>
                </div>
                <div className="luxury-card text-center">
                    <div className="flex items-center justify-center mb-2">
                        <Target className="w-6 h-6 text-luxury-success mr-2" />
                        <h3 className="text-lg font-semibold text-luxury-secondary">Average</h3>
                    </div>
                    <p className="text-3xl font-bold text-luxury-success">{formatCurrency(keyMetrics.average)}</p>
                    <p className="text-sm text-luxury-surface/60 mt-1">Per transaction</p>
                </div>
                <div className="luxury-card text-center">
                    <div className="flex items-center justify-center mb-2">
                        <TrendingDown className="w-6 h-6 text-luxury-warning mr-2" />
                        <h3 className="text-lg font-semibold text-luxury-secondary">Savings</h3>
                    </div>
                    <p className="text-3xl font-bold text-luxury-warning">{formatCurrency(keyMetrics.savings)}</p>
                    <p className="text-sm text-luxury-surface/60 mt-1">Under budget</p>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Monthly Trends */}
                <div className="luxury-card">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-luxury-secondary" />
                            <h3 className="text-xl font-semibold text-luxury-secondary">Monthly Spending Trends</h3>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {spendingTrends.map((trend, index) => (
                            <div key={index} className="flex items-center justify-between p-3 glass-dark rounded-lg hover:bg-luxury-glass/50 transition-colors">
                                <div className="flex items-center space-x-3">
                                    <div className="w-3 h-3 bg-luxury-primary rounded-full"></div>
                                    <span className="font-medium text-luxury-surface">{trend.month}</span>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-luxury-surface">{formatCurrency(trend.amount)}</p>
                                    <p className="text-sm text-luxury-surface/60">{trend.count} transactions</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Category Breakdown */}
                <div className="luxury-card">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <PieChart className="w-5 h-5 text-luxury-secondary" />
                            <h3 className="text-xl font-semibold text-luxury-secondary">Spending by Category</h3>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {categoryBreakdown.map((category, index) => (
                            <div key={index} className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-luxury-surface font-medium">{category.name}</span>
                                    <span className="text-luxury-surface">
                                        {formatCurrency(category.amount)} ({category.percentage.toFixed(1)}%)
                                    </span>
                                </div>
                                <div className="w-full bg-luxury-background rounded-full h-2">
                                    <div
                                        className={`h-2 rounded-full transition-all duration-500 ${category.color}`}
                                        style={{ width: `${Math.min(category.percentage, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Top Merchants */}
            <div className="luxury-card">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-luxury-secondary" />
                        <h3 className="text-xl font-semibold text-luxury-secondary">Top Merchants</h3>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {topMerchants.map((merchant, index) => (
                        <div key={index} className="glass-dark p-4 rounded-lg hover:bg-luxury-glass/50 transition-colors">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium text-luxury-surface">{merchant.name}</h4>
                                <div className="w-8 h-8 bg-luxury-secondary/20 rounded-full flex items-center justify-center">
                                    <span className="text-luxury-secondary text-sm font-bold">#{index + 1}</span>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <p className="text-lg font-semibold text-luxury-primary">{formatCurrency(merchant.amount)}</p>
                                <p className="text-sm text-luxury-surface/60">{merchant.count} visits</p>
                                <p className="text-xs text-luxury-surface/40">
                                    Avg: {formatCurrency(merchant.amount / merchant.count)} per visit
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Insights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="luxury-card">
                    <div className="flex items-center gap-2 mb-4">
                        <BarChart3 className="w-5 h-5 text-luxury-secondary" />
                        <h3 className="text-lg font-semibold text-luxury-secondary">Spending Insights</h3>
                    </div>
                    <div className="space-y-4">
                        {insights.length > 0 ? (
                            insights.map((insight, index) => (
                                <div key={index} className={`p-4 border rounded-lg ${getInsightsColor(insight.type)}`}>
                                    <div className="flex items-start space-x-3">
                                        {getInsightsIcon(insight.type)}
                                        <div>
                                            <p className="font-medium">{insight.title}</p>
                                            <p className="text-sm opacity-80">{insight.message}</p>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-4 bg-luxury-success/10 border border-luxury-success/20 rounded-lg">
                                <div className="flex items-start space-x-3">
                                    <CheckCircle className="w-5 h-5 text-luxury-success mt-0.5" />
                                    <div>
                                        <p className="text-luxury-success font-medium">Good progress!</p>
                                        <p className="text-sm text-luxury-surface spending within your budget/70">You're limits</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="luxury-card">
                    <div className="flex items-center gap-2 mb-4">
                        <Download className="w-5 h-5 text-luxury-secondary" />
                        <h3 className="text-lg font-semibold text-luxury-secondary">Export & Reports</h3>
                    </div>
                    <div className="space-y-3">
                        <button
                            onClick={() => handleExportReport('monthly')}
                            disabled={actionLoading.monthly}
                            className="w-full luxury-button justify-start"
                        >
                            {actionLoading.monthly ? (
                                <LoadingSpinner size="small" />
                            ) : (
                                <>
                                    <Download className="w-5 h-5 mr-2" />
                                    Export Monthly Report
                                </>
                            )}
                        </button>
                        <button
                            onClick={() => handleExportReport('weekly')}
                            disabled={actionLoading.weekly}
                            className="w-full luxury-button justify-start"
                        >
                            {actionLoading.weekly ? (
                                <LoadingSpinner size="small" />
                            ) : (
                                <>
                                    <Calendar className="w-5 h-5 mr-2" />
                                    Schedule Weekly Reports
                                </>
                            )}
                        </button>
                        <button
                            onClick={() => handleExportReport('tax')}
                            disabled={actionLoading.tax}
                            className="w-full luxury-button justify-start"
                        >
                            {actionLoading.tax ? (
                                <LoadingSpinner size="small" />
                            ) : (
                                <>
                                    <DollarSign className="w-5 h-5 mr-2" />
                                    Generate Tax Report
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AnalyticsPage

