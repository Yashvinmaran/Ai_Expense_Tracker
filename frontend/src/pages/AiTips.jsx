

import { useState, useEffect } from 'react'
import { LuxuryButton, PremiumLoadingSpinner } from '../components/ui/PremiumComponents'
import TipCard from '../components/ai/TipCard'
import ChatContainer from '../components/ai/ChatContainer'
import { aiService } from '../services/aiService'
import {
    Bot,
    Lightbulb,
    RefreshCw,
    Crown,
    Zap,
    Sparkles,
    Brain,
    Target,
    Shield,
    TrendingUp,
    DollarSign,
    MessageSquare,
    Eye,
    Star,
    Award,
    AlertTriangle,
    CheckCircle,
    Clock,
    Sparkles as SparkleIcon
} from 'lucide-react'

const AiTips = () => {
    const [tips, setTips] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [chatOpen, setChatOpen] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [activeTip, setActiveTip] = useState(null)
    const [refreshing, setRefreshing] = useState(false)
    const [spendingInsights, setSpendingInsights] = useState(null)

    useEffect(() => {
        fetchTips()
        fetchSpendingInsights()
    }, [])

    const fetchTips = async () => {
        try {
            setLoading(true)
            setError(null)
            const data = await aiService.getAiTips()
            setTips(data || [])
        } catch (error) {
            console.error('Error fetching AI tips:', error)
            setError(`Failed to load AI insights: ${error.message || 'Please check your connection and try again.'}`)
            setTips([])
        } finally {
            setLoading(false)
        }
    }

    const fetchSpendingInsights = async () => {
        try {
            const data = await aiService.getSpendingInsights()
            setSpendingInsights(data)
        } catch (error) {
            console.error('Error fetching spending insights:', error)
        }
    }


    const refreshTips = async () => {
        try {
            setRefreshing(true)

            // Trigger AI pattern analysis and get fresh insights
            const [tipsData, insightsData] = await Promise.all([
                aiService.getAiTips(),
                aiService.analyzeSpendingPatterns()
            ])

            setTips(tipsData || [])
            setSpendingInsights(insightsData)

            // Refresh cost-saving suggestions
            try {
                const costSavingTips = await aiService.getCostSavingSuggestions()
                if (costSavingTips && costSavingTips.length > 0) {
                    setTips(prev => [...costSavingTips, ...prev])
                }
            } catch (costSavingError) {
                console.error('Error fetching cost-saving suggestions:', costSavingError)
            }

        } catch (error) {
            console.error('Error refreshing AI analysis:', error)
            setError('Failed to refresh AI analysis. Please try again.')
        } finally {
            setRefreshing(false)
        }
    }

    const handleTipAction = (tipId, action) => {
        console.log(`Tip ${tipId} action: ${action}`)
        setActiveTip(activeTip === tipId ? null : tipId)
    }

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'from-red-400 to-rose-400'
            case 'medium': return 'from-yellow-400 to-orange-400'
            case 'low': return 'from-luxury-success to-emerald-400'
            default: return 'from-luxury-accent to-luxury-secondary'
        }
    }

    const getPriorityIcon = (priority) => {
        switch (priority) {
            case 'high': return <AlertTriangle className="h-4 w-4" />
            case 'medium': return <Clock className="h-4 w-4" />
            case 'low': return <CheckCircle className="h-4 w-4" />
            default: return <Star className="h-4 w-4" />
        }
    }

    const categories = ['all', 'Spending Alert', 'Budget Tip', 'Savings', 'Achievement', 'Subscription', 'Rewards']
    const filteredTips = selectedCategory === 'all' ? tips : tips.filter(tip => tip.category === selectedCategory)

    const totalPotentialSavings = tips.reduce((sum, tip) => sum + tip.potentialSavings, 0)
    const highPriorityTips = tips.filter(tip => tip.priority === 'high').length
    const categoriesAnalyzed = new Set(tips.map(tip => tip.category)).size
    const averageConfidence = Math.round(tips.reduce((sum, tip) => sum + tip.confidence, 0) / tips.length)

    return (
        <div className="space-y-8 animate-fade-in-up">
            {/* Premium Header */}
            <div className="relative overflow-hidden bg-premium-gradient/10 border border-luxury-accent/20 rounded-luxury p-8 backdrop-blur-sm">
                <div className="absolute inset-0 bg-premium-gradient/5" />
                <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-4 mb-6 lg:mb-0">
                        <div className="p-3 bg-premium-gradient rounded-luxury">
                            <Brain className="h-8 w-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-luxury font-bold text-luxury-secondary">
                                Premium AI Insights
                            </h1>
                            <p className="text-luxury-surface/70 mt-1">
                                Intelligent recommendations for your luxury lifestyle
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <LuxuryButton variant="outline" size="sm" className="text-luxury-accent">
                            <Eye className="h-4 w-4 mr-2" />
                            View History
                        </LuxuryButton>

                        <LuxuryButton
                            size="sm"
                            shimmer
                            onClick={refreshTips}
                            disabled={refreshing}
                            className={refreshing ? 'opacity-75' : ''}
                        >
                            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                            {refreshing ? 'Analyzing...' : 'Refresh AI Analysis'}
                        </LuxuryButton>
                    </div>
                </div>
            </div>


            {/* Error Banner */}
            {error && (
                <div className="bg-luxury-warning/10 border border-luxury-warning/20 rounded-luxury p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                        <AlertTriangle className="h-5 w-5 text-luxury-warning" />
                        <p className="text-luxury-surface">{error}</p>
                        <LuxuryButton
                            size="sm"
                            variant="ghost"
                            onClick={fetchTips}
                            className="ml-auto text-luxury-accent hover:bg-luxury-accent/10"
                        >
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Retry
                        </LuxuryButton>
                    </div>
                </div>
            )}

            {/* Premium AI Status & Filters */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3">
                    <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="h-3 w-3 bg-luxury-success rounded-full animate-pulse"></div>
                                    <div className="absolute inset-0 h-3 w-3 bg-luxury-success/50 rounded-full animate-ping"></div>
                                </div>
                                <span className="font-luxury font-semibold text-luxury-secondary">
                                    AI Analysis Engine
                                </span>
                                <span className="text-sm text-luxury-accent">● Active</span>
                            </div>
                            <div className="text-sm text-luxury-surface/70">
                                Last updated: {new Date().toLocaleTimeString()}
                            </div>
                        </div>

                        {/* Category Filters */}
                        <div className="flex flex-wrap gap-2">
                            {categories.map((category) => (
                                <LuxuryButton
                                    key={category}
                                    variant={selectedCategory === category ? "default" : "ghost"}
                                    size="sm"
                                    onClick={() => setSelectedCategory(category)}
                                    className={`text-xs ${selectedCategory === category
                                        ? 'bg-premium-gradient text-white'
                                        : 'text-luxury-surface/70 hover:text-luxury-accent'
                                        }`}
                                >
                                    {category === 'all' ? 'All Categories' : category}
                                </LuxuryButton>
                            ))}
                        </div>
                    </div>
                </div>

                {/* AI Chat Button */}
                <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm flex items-center justify-center">
                    <LuxuryButton
                        size="lg"
                        shimmer
                        onClick={() => setChatOpen(true)}
                        className="w-full bg-premium-gradient"
                    >
                        <MessageSquare className="h-5 w-5 mr-2" />
                        Chat with AI
                    </LuxuryButton>
                </div>
            </div>

            {/* Premium Tips Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    [...Array(6)].map((_, i) => (
                        <div key={i} className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                            <div className="h-6 bg-luxury-glass-border rounded animate-pulse mb-4" />
                            <div className="space-y-2 mb-4">
                                <div className="h-4 bg-luxury-glass-border rounded animate-pulse" />
                                <div className="h-4 bg-luxury-glass-border rounded animate-pulse w-3/4" />
                            </div>
                            <div className="h-20 bg-luxury-glass-border rounded animate-pulse" />
                        </div>
                    ))
                ) : (
                    filteredTips.map((tip, index) => (
                        <div
                            key={tip.id}
                            className={`bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm cursor-pointer transition-all duration-300 hover:scale-105 hover:border-luxury-accent/50 group animate-slide-in-from-left`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                            onClick={() => handleTipAction(tip.id, 'expand')}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 bg-gradient-to-r ${getPriorityColor(tip.priority)} rounded-luxury group-hover:animate-pulse`}>
                                        {getPriorityIcon(tip.priority)}
                                    </div>
                                    <div>
                                        <h3 className="font-luxury font-semibold text-luxury-secondary text-sm">
                                            {tip.title}
                                        </h3>
                                        <span className="text-xs text-luxury-surface/50 uppercase tracking-wide">
                                            {tip.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-lg">{tip.icon}</div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="mb-4">
                                <p className="text-luxury-surface/90 leading-relaxed text-sm">
                                    {tip.content}
                                </p>
                            </div>

                            {/* Metrics */}
                            <div className="grid grid-cols-3 gap-3 mb-4">
                                <div className="text-center">
                                    <div className="text-lg font-luxury font-bold text-luxury-accent">
                                        {tip.confidence}%
                                    </div>
                                    <div className="text-xs text-luxury-surface/70">Confidence</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-lg font-luxury font-bold text-luxury-success">
                                        ${tip.potentialSavings}
                                    </div>
                                    <div className="text-xs text-luxury-surface/70">Potential</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-lg font-luxury font-bold text-luxury-secondary">
                                        {tip.estimatedImpact}
                                    </div>
                                    <div className="text-xs text-luxury-surface/70">Impact</div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2">
                                <LuxuryButton size="sm" variant="ghost" className="flex-1 text-luxury-accent">
                                    <Eye className="h-3 w-3 mr-1" />
                                    View
                                </LuxuryButton>
                                <LuxuryButton size="sm" variant="ghost" className="flex-1 text-luxury-success">
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    Save
                                </LuxuryButton>
                            </div>

                            {/* Expanded Details */}
                            {activeTip === tip.id && (
                                <div className="mt-4 p-4 bg-premium-gradient/10 rounded-luxury border border-luxury-accent/20 animate-fade-in">
                                    <div className="space-y-2 text-xs text-luxury-surface/70">
                                        <div className="flex justify-between">
                                            <span>Trend:</span>
                                            <span className="text-luxury-accent capitalize">{tip.trend}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Priority:</span>
                                            <span className={`capitalize ${tip.priority === 'high' ? 'text-luxury-warning' :
                                                tip.priority === 'medium' ? 'text-yellow-400' : 'text-luxury-success'
                                                }`}>
                                                {tip.priority}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Confidence:</span>
                                            <span className="text-luxury-accent">{tip.confidence}%</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            {/* No Tips State */}
            {!loading && filteredTips.length === 0 && (
                <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-12 backdrop-blur-sm text-center">
                    <div className="p-4 bg-premium-gradient/20 rounded-luxury w-fit mx-auto mb-6">
                        <Lightbulb className="h-12 w-12 text-luxury-accent" />
                    </div>
                    <h3 className="text-xl font-luxury font-bold text-luxury-secondary mb-2">
                        No tips in this category
                    </h3>
                    <p className="text-luxury-surface/70 mb-6">
                        {selectedCategory === 'all'
                            ? 'Add some expenses to get personalized AI insights'
                            : `No tips available for ${selectedCategory} category`
                        }
                    </p>
                    <LuxuryButton shimmer onClick={refreshTips}>
                        <SparkleIcon className="h-4 w-4 mr-2" />
                        Generate New Insights
                    </LuxuryButton>
                </div>
            )}

            {/* Premium Summary Stats */}
            {!loading && tips.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-premium-gradient rounded-luxury">
                                <DollarSign className="h-5 w-5 text-white" />
                            </div>
                            <h3 className="font-luxury font-semibold text-luxury-secondary">
                                Total Potential
                            </h3>
                        </div>
                        <div className="text-2xl font-luxury font-bold text-luxury-accent mb-2">
                            ${totalPotentialSavings.toLocaleString()}
                        </div>
                        <div className="text-sm text-luxury-surface/70">Per year savings</div>
                        <div className="mt-3 w-full bg-luxury-glass-border rounded-full h-2">
                            <div className="h-2 bg-premium-gradient rounded-full animate-glow" style={{ width: '85%' }} />
                        </div>
                    </div>

                    <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-gradient-to-r from-red-400 to-rose-400 rounded-luxury">
                                <AlertTriangle className="h-5 w-5 text-white" />
                            </div>
                            <h3 className="font-luxury font-semibold text-luxury-secondary">
                                High Priority
                            </h3>
                        </div>
                        <div className="text-2xl font-luxury font-bold text-luxury-warning mb-2">
                            {highPriorityTips}
                        </div>
                        <div className="text-sm text-luxury-surface/70">Need attention</div>
                        <div className="mt-3 flex items-center gap-1">
                            <div className="h-2 w-2 bg-luxury-warning rounded-full animate-pulse" />
                            <span className="text-xs text-luxury-warning">Urgent</span>
                        </div>
                    </div>

                    <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-premium-gradient rounded-luxury">
                                <Target className="h-5 w-5 text-white" />
                            </div>
                            <h3 className="font-luxury font-semibold text-luxury-secondary">
                                Categories
                            </h3>
                        </div>
                        <div className="text-2xl font-luxury font-bold text-luxury-accent mb-2">
                            {categoriesAnalyzed}
                        </div>
                        <div className="text-sm text-luxury-surface/70">Analyzed areas</div>
                        <div className="mt-3 flex items-center gap-1">
                            <Shield className="h-3 w-3 text-luxury-accent" />
                            <span className="text-xs text-luxury-accent">Comprehensive</span>
                        </div>
                    </div>

                    <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-gradient-to-r from-luxury-success to-emerald-400 rounded-luxury">
                                <Award className="h-5 w-5 text-white" />
                            </div>
                            <h3 className="font-luxury font-semibold text-luxury-secondary">
                                AI Confidence
                            </h3>
                        </div>
                        <div className="text-2xl font-luxury font-bold text-luxury-success mb-2">
                            {averageConfidence}%
                        </div>
                        <div className="text-sm text-luxury-surface/70">Average accuracy</div>
                        <div className="mt-3 flex items-center gap-1">
                            <Star className="h-3 w-3 text-luxury-success" />
                            <span className="text-xs text-luxury-success">High quality</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Chat Modal */}
            {chatOpen && (
                <ChatContainer
                    onClose={() => setChatOpen(false)}
                />
            )}
        </div>
    )
}

export default AiTips

