import { useState, useEffect } from 'react'
import { LuxuryCard, LuxuryButton, PremiumLoadingSpinner } from '../components/ui/PremiumComponents'
import StatCard from '../components/dashboard/StatCard'
import BudgetCard from '../components/dashboard/BudgetCard'
import CategoryPieChart from '../components/dashboard/CategoryPieChart'
import MonthlyLine from '../components/dashboard/MonthlyLine'
import AITipsCard from '../components/dashboard/AITipsCard'
import { analyticsService } from '../services/analyticsService'
import { budgetService } from '../services/budgetService'
import { formatCurrency } from '../utils/cn'
import { TrendingUp, TrendingDown, Sparkles, Crown, Target, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

const Dashboard = () => {
    const [dashboardData, setDashboardData] = useState({
        analytics: null,
        budgets: null,
        loading: true,
        error: null
    })

    const [quickStats, setQuickStats] = useState({
        totalExpenses: 0,
        monthlyBudget: 0,
        categories: 0,
        savings: 0,
        trend: 'loading'
    })

    useEffect(() => {
        fetchDashboardData()
    }, [])

    const fetchDashboardData = async () => {
        try {
            setDashboardData(prev => ({ ...prev, loading: true, error: null }))

            // Fetch analytics and budget data in parallel
            const [analyticsResponse, budgetsResponse] = await Promise.all([
                analyticsService.getDashboardAnalytics(),
                budgetService.getBudgetComparison()
            ])

            // Process analytics data
            const analytics = analyticsResponse
            const budgets = budgetsResponse

            // Calculate quick stats
            const totalExpenses = analytics?.totalExpenses || 0
            const monthlyBudget = budgets?.totalBudget || 0
            const categories = analytics?.categoryCount || 0
            const savings = budgets?.potentialSavings || 0

            setQuickStats({
                totalExpenses,
                monthlyBudget,
                categories,
                savings,
                trend: analytics?.trend || 'stable'
            })

            setDashboardData({
                analytics,
                budgets,
                loading: false,
                error: null
            })

        } catch (error) {
            console.error('Error fetching dashboard data:', error)
            setDashboardData(prev => ({
                ...prev,
                loading: false,
                error: 'Failed to load dashboard data. Using demo data.'
            }))

            // Fallback to demo data
            setQuickStats({
                totalExpenses: 2847.50,
                monthlyBudget: 3500.00,
                categories: 8,
                savings: 652.50,
                trend: 'increasing'
            })
        }
    }

    const budgetProgress = quickStats.monthlyBudget > 0 ? (quickStats.totalExpenses / quickStats.monthlyBudget) * 100 : 0

    if (dashboardData.loading) {
        return (
            <div className="space-y-8">
                {/* Loading Header */}
                <div className="animate-fade-in-down">
                    <div className="h-8 bg-luxury-glass rounded-lg w-64 mb-2 animate-pulse" />
                    <div className="h-4 bg-luxury-glass rounded-lg w-96 animate-pulse" />
                </div>

                {/* Loading Stats Cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {[...Array(4)].map((_, i) => (
                        <LuxuryCard key={i} className="p-6">
                            <div className="space-y-4">
                                <div className="h-4 bg-luxury-glass rounded w-3/4 animate-pulse" />
                                <div className="h-8 bg-luxury-glass rounded w-1/2 animate-pulse" />
                                <div className="h-4 bg-luxury-glass rounded w-2/3 animate-pulse" />
                            </div>
                        </LuxuryCard>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Premium Header */}
            <div className="animate-fade-in-down">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-premium-gradient rounded-luxury shadow-premium">
                        <Crown className="h-8 w-8 text-luxury-background animate-glow" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-luxury font-bold text-luxury-secondary">
                            Financial Dashboard
                        </h1>
                        <p className="text-luxury-surface/70 text-lg">
                            Welcome back! Here's your luxury expense overview.
                        </p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-3">
                    <Link to="/add-expense">
                        <LuxuryButton variant="secondary" size="sm" shimmer>
                            <Sparkles className="h-4 w-4 mr-2" />
                            Add Expense
                        </LuxuryButton>
                    </Link>
                    <Link to="/budget">
                        <LuxuryButton variant="outline" size="sm">
                            <Target className="h-4 w-4 mr-2" />
                            Manage Budget
                        </LuxuryButton>
                    </Link>
                    <Link to="/analytics">
                        <LuxuryButton variant="ghost" size="sm">
                            <TrendingUp className="h-4 w-4 mr-2" />
                            View Analytics
                        </LuxuryButton>
                    </Link>
                </div>
            </div>

            {/* Premium Stats Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Expenses"
                    value={formatCurrency(quickStats.totalExpenses)}
                    change="+12.5%"
                    changeType="increase"
                    trend={quickStats.trend}
                    icon={<Zap className="h-6 w-6" />}
                    gradient="from-blue-500 to-purple-600"
                />
                <StatCard
                    title="Monthly Budget"
                    value={formatCurrency(quickStats.monthlyBudget)}
                    change={`${budgetProgress.toFixed(1)}% used`}
                    changeType={budgetProgress > 80 ? "warning" : "success"}
                    trend="stable"
                    icon={<Target className="h-6 w-6" />}
                    gradient="from-green-500 to-teal-600"
                />
                <StatCard
                    title="Categories"
                    value={quickStats.categories}
                    change="+2"
                    changeType="increase"
                    trend="increasing"
                    icon={<TrendingUp className="h-6 w-6" />}
                    gradient="from-purple-500 to-pink-600"
                />
                <StatCard
                    title="Potential Savings"
                    value={formatCurrency(quickStats.savings)}
                    change="+8.2%"
                    changeType="increase"
                    trend="increasing"
                    icon={<Sparkles className="h-6 w-6" />}
                    gradient="from-yellow-500 to-orange-600"
                />
            </div>

            {/* Premium Budget Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <LuxuryCard className="p-0 overflow-hidden">
                        <div className="p-6 border-b border-luxury-glass-border">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-semibold text-luxury-secondary flex items-center gap-2">
                                    <TrendingUp className="h-5 w-5" />
                                    Monthly Spending Trend
                                </h2>
                                <LuxuryButton size="sm" variant="ghost">
                                    View Details
                                </LuxuryButton>
                            </div>
                        </div>
                        <div className="p-6">
                            <MonthlyLine data={dashboardData.analytics?.monthlyData} />
                        </div>
                    </LuxuryCard>
                </div>
                <div>
                    <BudgetCard
                        budget={quickStats.monthlyBudget}
                        spent={quickStats.totalExpenses}
                        remaining={quickStats.monthlyBudget - quickStats.totalExpenses}
                        data={dashboardData.budgets}
                    />
                </div>
            </div>

            {/* Charts and AI Tips */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <LuxuryCard className="p-0 overflow-hidden">
                    <div className="p-6 border-b border-luxury-glass-border">
                        <h2 className="text-xl font-semibold text-luxury-secondary flex items-center gap-2">
                            <TrendingUp className="h-5 w-5" />
                            Spending by Category
                        </h2>
                    </div>
                    <div className="p-6">
                        <CategoryPieChart data={dashboardData.analytics?.categoryData} />
                    </div>
                </LuxuryCard>

                <AITipsCard />
            </div>

            {/* Error Banner */}
            {dashboardData.error && (
                <LuxuryCard className="border-luxury-warning bg-luxury-warning/10">
                    <div className="p-4 flex items-center gap-3">
                        <div className="h-2 w-2 bg-luxury-warning rounded-full animate-pulse" />
                        <p className="text-luxury-surface">{dashboardData.error}</p>
                    </div>
                </LuxuryCard>
            )}
        </div>
    )
}

export default Dashboard
