
import { useState, useEffect } from 'react'
import { LuxuryButton } from '../components/ui/PremiumComponents'
import CategoryPieChart from '../components/dashboard/CategoryPieChart'
import MonthlyLine from '../components/dashboard/MonthlyLine'
import { formatCurrency } from '../utils/cn'
import {
    TrendingUp,
    TrendingDown,
    DollarSign,
    Calendar,
    Crown,
    BarChart3,
    Target,
    Shield,
    Zap,
    Sparkles,
    ArrowUp,
    ArrowDown,
    Activity,
    Eye
} from 'lucide-react'

const Analytics = () => {
    const [analytics, setAnalytics] = useState({
        totalSpent: 0,
        monthlyChange: 0,
        topCategory: '',
        averageDaily: 0
    })
    const [loading, setLoading] = useState(true)
    const [activeMetric, setActiveMetric] = useState(null)

    useEffect(() => {
        const fetchAnalytics = async () => {
            await new Promise(resolve => setTimeout(resolve, 1000))

            setAnalytics({
                totalSpent: 2847.50,
                monthlyChange: 12.5,
                topCategory: 'Food & Dining',
                averageDaily: 94.92
            })
            setLoading(false)
        }

        fetchAnalytics()
    }, [])

    const handleMetricClick = (metricIndex) => {
        setActiveMetric(activeMetric === metricIndex ? null : metricIndex)
    }

    if (loading) {
        return (
            <div className="space-y-8 animate-fade-in-up">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                            <div className="h-4 bg-luxury-glass-border rounded animate-pulse mb-4" />
                            <div className="h-8 bg-luxury-glass-border rounded animate-pulse" />
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    const metricCards = [
        {
            title: 'Total Spent',
            value: formatCurrency(analytics.totalSpent),
            subtitle: 'This month',
            icon: <Crown className="h-5 w-5 text-luxury-accent" />,
            trend: '+5.2%',
            trendUp: true,
            gradient: 'from-luxury-accent to-luxury-secondary'
        },
        {
            title: 'Monthly Change',
            value: `${analytics.monthlyChange > 0 ? '+' : ''}${analytics.monthlyChange}%`,
            subtitle: 'vs last month',
            icon: analytics.monthlyChange > 0 ?
                <TrendingUp className="h-5 w-5 text-luxury-warning" /> :
                <TrendingDown className="h-5 w-5 text-luxury-success" />,
            trend: analytics.monthlyChange > 0 ? '+' + Math.abs(analytics.monthlyChange - 8) + '%' : '-3.2%',
            trendUp: analytics.monthlyChange > 0,
            gradient: analytics.monthlyChange > 0 ? 'from-luxury-warning to-red-400' : 'from-luxury-success to-green-400'
        },
        {
            title: 'Top Category',
            value: analytics.topCategory,
            subtitle: 'Highest spending',
            icon: <Target className="h-5 w-5 text-luxury-accent" />,
            trend: '32.1%',
            trendUp: true,
            gradient: 'from-purple-400 to-luxury-accent'
        },
        {
            title: 'Daily Average',
            value: formatCurrency(analytics.averageDaily),
            subtitle: 'Per day',
            icon: <Activity className="h-5 w-5 text-luxury-accent" />,
            trend: '+2.8%',
            trendUp: true,
            gradient: 'from-luxury-secondary to-luxury-accent'
        }
    ]

    return (
        <div className="space-y-8 animate-fade-in-up">
            {/* Premium Header */}
            <div className="relative overflow-hidden bg-premium-gradient/10 border border-luxury-accent/20 rounded-luxury p-8 backdrop-blur-sm">
                <div className="absolute inset-0 bg-premium-gradient/5" />
                <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-4 mb-6 lg:mb-0">
                        <div className="p-3 bg-premium-gradient rounded-luxury">
                            <BarChart3 className="h-8 w-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-luxury font-bold text-luxury-secondary">
                                Premium Analytics Dashboard
                            </h1>
                            <p className="text-luxury-surface/70 mt-1">
                                Advanced insights into your luxury lifestyle patterns
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <LuxuryButton variant="outline" size="sm" className="text-luxury-accent">
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                        </LuxuryButton>
                        <LuxuryButton size="sm" shimmer>
                            <Sparkles className="h-4 w-4 mr-2" />
                            Generate Insights
                        </LuxuryButton>
                    </div>
                </div>
            </div>

            {/* Premium Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {metricCards.map((card, index) => (
                    <div
                        key={index}
                        className={`bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:scale-105 hover:border-luxury-accent/50 group animate-slide-in-from-left`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                        onClick={() => handleMetricClick(index)}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-2 bg-gradient-to-r ${card.gradient} rounded-luxury group-hover:animate-pulse`}>
                                {card.icon}
                            </div>
                            <div className="flex items-center gap-1">
                                {card.trendUp ? (
                                    <ArrowUp className="h-3 w-3 text-luxury-success" />
                                ) : (
                                    <ArrowDown className="h-3 w-3 text-luxury-warning" />
                                )}
                                <span className={`text-xs font-medium ${card.trendUp ? 'text-luxury-success' : 'text-luxury-warning'}`}>
                                    {card.trend}
                                </span>
                            </div>
                        </div>

                        <div className="mb-2">
                            <h3 className="text-sm font-luxury text-luxury-surface/70 uppercase tracking-wide">
                                {card.title}
                            </h3>
                        </div>

                        <div className="mb-3">
                            <div className={`text-2xl font-luxury font-bold ${card.trendUp ? 'text-luxury-accent' : card.title === 'Monthly Change' && !card.trendUp ? 'text-luxury-success' : 'text-luxury-secondary'}`}>
                                {card.value}
                            </div>
                        </div>

                        <div className="text-xs text-luxury-surface/50 font-medium">
                            {card.subtitle}
                        </div>

                        {/* Hover Details */}
                        {activeMetric === index && (
                            <div className="mt-4 p-3 bg-premium-gradient/10 rounded-luxury border border-luxury-accent/20 animate-fade-in">
                                <div className="text-xs text-luxury-surface/70 space-y-1">
                                    <div>• Performance vs target: 92%</div>
                                    <div>• Trend direction: {card.trendUp ? '📈 Increasing' : '📉 Decreasing'}</div>
                                    <div>• Confidence level: High</div>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Interactive Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Monthly Spending Trend */}
                <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-premium-gradient rounded-luxury">
                                <TrendingUp className="h-5 w-5 text-white" />
                            </div>
                            <h3 className="text-xl font-luxury font-semibold text-luxury-secondary">
                                Premium Spending Trends
                            </h3>
                        </div>
                        <LuxuryButton variant="ghost" size="sm" className="text-luxury-accent">
                            <Zap className="h-4 w-4" />
                        </LuxuryButton>
                    </div>
                    <div className="h-80 bg-premium-gradient/5 rounded-luxury border border-luxury-glass-border p-4">
                        <MonthlyLine />
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm text-luxury-surface/70">
                        <span>Last 12 months</span>
                        <span className="flex items-center gap-1 text-luxury-accent">
                            <Sparkles className="h-3 w-3" />
                            Premium Analytics
                        </span>
                    </div>
                </div>

                {/* Category Distribution */}
                <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-premium-gradient rounded-luxury">
                                <Target className="h-5 w-5 text-white" />
                            </div>
                            <h3 className="text-xl font-luxury font-semibold text-luxury-secondary">
                                Premium Category Insights
                            </h3>
                        </div>
                        <LuxuryButton variant="ghost" size="sm" className="text-luxury-accent">
                            <Eye className="h-4 w-4" />
                        </LuxuryButton>
                    </div>
                    <div className="h-80 bg-premium-gradient/5 rounded-luxury border border-luxury-glass-border p-4">
                        <CategoryPieChart />
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm text-luxury-surface/70">
                        <span>Category breakdown</span>
                        <span className="flex items-center gap-1 text-luxury-accent">
                            <Shield className="h-3 w-3" />
                            Detailed Analysis
                        </span>
                    </div>
                </div>
            </div>

            {/* Premium Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Spending Comparison */}
                <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-premium-gradient rounded-luxury">
                            <BarChart3 className="h-5 w-5 text-white" />
                        </div>
                        <h3 className="text-lg font-luxury font-semibold text-luxury-secondary">
                            Premium Comparison
                        </h3>
                    </div>
                    <div className="space-y-6">
                        <div className="relative">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm text-luxury-surface/70">This Month</span>
                                <span className="font-luxury font-bold text-luxury-accent">
                                    {formatCurrency(2847.50)}
                                </span>
                            </div>
                            <div className="w-full bg-luxury-glass-border rounded-full h-3 overflow-hidden">
                                <div
                                    className="h-3 bg-premium-gradient rounded-full transition-all duration-1000 animate-glow"
                                    style={{ width: '85%' }}
                                />
                            </div>
                        </div>

                        <div className="relative">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm text-luxury-surface/70">Last Month</span>
                                <span className="font-luxury font-bold text-luxury-secondary">
                                    {formatCurrency(2531.20)}
                                </span>
                            </div>
                            <div className="w-full bg-luxury-glass-border rounded-full h-3 overflow-hidden">
                                <div
                                    className="h-3 bg-luxury-glass-border rounded-full"
                                    style={{ width: '75%' }}
                                />
                            </div>
                        </div>

                        <div className="relative">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm text-luxury-surface/70">Target Budget</span>
                                <span className="font-luxury font-bold text-luxury-success">
                                    {formatCurrency(3200.00)}
                                </span>
                            </div>
                            <div className="w-full bg-luxury-glass-border rounded-full h-3 overflow-hidden">
                                <div
                                    className="h-3 bg-luxury-success/60 rounded-full"
                                    style={{ width: '95%' }}
                                />
                            </div>
                        </div>

                        <div className="pt-4 border-t border-luxury-glass-border">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-luxury text-luxury-surface/70">Budget Efficiency</span>
                                <span className="font-luxury font-bold text-luxury-success">
                                    89% Efficient
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Premium Category Breakdown */}
                <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-premium-gradient rounded-luxury">
                            <Target className="h-5 w-5 text-white" />
                        </div>
                        <h3 className="text-lg font-luxury font-semibold text-luxury-secondary">
                            Premium Categories
                        </h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            { name: 'Food & Dining', percentage: 29.9, color: 'from-purple-400 to-pink-400', amount: 851.23 },
                            { name: 'Transportation', percentage: 14.8, color: 'from-blue-400 to-cyan-400', amount: 421.43 },
                            { name: 'Shopping', percentage: 13.4, color: 'from-green-400 to-emerald-400', amount: 381.56 },
                            { name: 'Entertainment', percentage: 11.2, color: 'from-yellow-400 to-orange-400', amount: 318.92 },
                            { name: 'Utilities', percentage: 8.7, color: 'from-red-400 to-rose-400', amount: 247.73 }
                        ].map((category, index) => (
                            <div key={index} className="group cursor-pointer" onClick={() => handleMetricClick(index + 10)}>
                                <div className="flex justify-between items-center mb-2">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-4 h-4 bg-gradient-to-r ${category.color} rounded-full group-hover:animate-pulse`} />
                                        <span className="text-sm font-luxury text-luxury-surface/90">{category.name}</span>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-luxury font-bold text-luxury-accent">
                                            {category.percentage}%
                                        </div>
                                        <div className="text-xs text-luxury-surface/50">
                                            {formatCurrency(category.amount)}
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full bg-luxury-glass-border rounded-full h-2 overflow-hidden">
                                    <div
                                        className={`h-2 bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 group-hover:animate-shimmer`}
                                        style={{ width: `${category.percentage}%` }}
                                    />
                                </div>
                                {activeMetric === index + 10 && (
                                    <div className="mt-3 p-3 bg-premium-gradient/10 rounded-luxury border border-luxury-accent/20 animate-fade-in">
                                        <div className="text-xs text-luxury-surface/70 space-y-1">
                                            <div>• Trend: 📈 +3.2% vs last month</div>
                                            <div>• Budget status: On track</div>
                                            <div>• Recommendation: Maintain current spending</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Premium Insights */}
                <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-premium-gradient rounded-luxury">
                            <Sparkles className="h-5 w-5 text-white" />
                        </div>
                        <h3 className="text-lg font-luxury font-semibold text-luxury-secondary">
                            AI-Powered Insights
                        </h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            {
                                icon: '🎯',
                                title: 'Budget Performance',
                                message: "You're 18% under your monthly budget",
                                type: 'success',
                                bgColor: 'bg-luxury-success/10',
                                textColor: 'text-luxury-success'
                            },
                            {
                                icon: '📈',
                                title: 'Spending Trend',
                                message: "Your spending decreased by 5% this week",
                                type: 'positive',
                                bgColor: 'bg-premium-gradient/10',
                                textColor: 'text-luxury-accent'
                            },
                            {
                                icon: '💡',
                                title: 'Optimization Tip',
                                message: "Consider setting a grocery budget limit",
                                type: 'warning',
                                bgColor: 'bg-yellow-400/10',
                                textColor: 'text-yellow-400'
                            },
                            {
                                icon: '⚡',
                                title: 'Premium Insight',
                                message: "Luxury dining categories show 12% growth",
                                type: 'info',
                                bgColor: 'bg-luxury-accent/10',
                                textColor: 'text-luxury-accent'
                            }
                        ].map((insight, index) => (
                            <div key={index} className={`p-4 ${insight.bgColor} rounded-luxury border border-luxury-glass-border hover:border-luxury-accent/30 transition-all duration-300 group cursor-pointer animate-slide-in-from-left`} style={{ animationDelay: `${index * 0.1}s` }}>
                                <div className="flex items-start gap-3">
                                    <div className="text-lg group-hover:animate-bounce">
                                        {insight.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-luxury font-semibold text-luxury-secondary text-sm mb-1">
                                            {insight.title}
                                        </h4>
                                        <p className={`text-sm ${insight.textColor} leading-relaxed`}>
                                            {insight.message}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Analytics

