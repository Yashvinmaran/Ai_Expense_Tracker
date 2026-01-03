import { LuxuryCard, LuxuryButton } from '../ui/PremiumComponents'
import { formatCurrency } from '../../utils/cn'
import { PlusCircle, AlertTriangle, TrendingUp, Target, Zap, Crown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

const BudgetCard = ({ budget, spent, remaining, data }) => {
    const percentage = budget > 0 ? (spent / budget) * 100 : 0
    const isOverBudget = percentage > 100
    const isNearLimit = percentage > 80 && percentage <= 100

    const getStatusColor = () => {
        if (isOverBudget) return 'text-luxury-error'
        if (isNearLimit) return 'text-luxury-warning'
        return 'text-luxury-success'
    }

    const getProgressGradient = () => {
        if (isOverBudget) return 'from-luxury-error to-red-600'
        if (isNearLimit) return 'from-luxury-warning to-yellow-600'
        return 'from-luxury-success to-emerald-600'
    }

    const getStatusIcon = () => {
        if (isOverBudget) return <AlertTriangle className="h-5 w-5" />
        if (isNearLimit) return <Target className="h-5 w-5" />
        return <Crown className="h-5 w-5" />
    }

    const getStatusText = () => {
        if (isOverBudget) return 'Over Budget'
        if (isNearLimit) return 'Near Limit'
        return 'On Track'
    }

    const getProgressWidth = () => {
        return Math.min(percentage, 100)
    }

    return (
        <LuxuryCard className="group hover-lift relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
                <div className={cn('w-full h-full bg-gradient-to-br', getProgressGradient())} />
            </div>

            <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className={cn(
                            'p-2 rounded-luxury shadow-premium',
                            `bg-gradient-to-br ${getProgressGradient()}`
                        )}>
                            <Target className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-luxury-secondary">Monthly Budget</h3>
                            <p className="text-xs text-luxury-surface/60">Current period</p>
                        </div>
                    </div>
                    <Link to="/budget">
                        <LuxuryButton size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <PlusCircle className="h-4 w-4 mr-2" />
                            Manage
                        </LuxuryButton>
                    </Link>
                </div>

                {/* Main Stats */}
                <div className="text-center mb-6">
                    <div className={cn('text-3xl font-bold mb-2', getStatusColor())}>
                        {formatCurrency(spent)}
                    </div>
                    <div className="text-sm text-luxury-surface/70 mb-1">
                        of {formatCurrency(budget)}
                    </div>
                    <div className={cn(
                        'inline-flex items-center gap-2 px-3 py-1 rounded-luxury text-sm font-medium',
                        isOverBudget && 'bg-luxury-error/20 text-luxury-error',
                        isNearLimit && !isOverBudget && 'bg-luxury-warning/20 text-luxury-warning',
                        !isNearLimit && !isOverBudget && 'bg-luxury-success/20 text-luxury-success'
                    )}>
                        {getStatusIcon()}
                        <span>{getStatusText()}</span>
                        <span>({percentage.toFixed(1)}%)</span>
                    </div>
                </div>

                {/* Premium Progress Bar */}
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-luxury-surface/60">Budget Progress</span>
                        <span className="text-xs text-luxury-surface/60">
                            {percentage.toFixed(1)}% used
                        </span>
                    </div>
                    <div className="relative h-3 bg-luxury-glass rounded-full overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-luxury-glass-border to-luxury-glass-border opacity-30" />
                        <div
                            className={cn(
                                'h-full rounded-full transition-all duration-700 ease-out bg-gradient-to-r',
                                getProgressGradient()
                            )}
                            style={{ width: `${getProgressWidth()}%` }}
                        >
                            <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                        </div>

                        {/* Progress Indicator */}
                        <div
                            className={cn(
                                'absolute top-1/2 transform -translate-y-1/2 w-6 h-6 rounded-full border-2 border-white shadow-premium transition-all duration-300',
                                `bg-gradient-to-br ${getProgressGradient()}`
                            )}
                            style={{ left: `${getProgressWidth()}%`, marginLeft: '-12px' }}
                        >
                            <div className="absolute inset-0.5 bg-white/30 rounded-full animate-pulse" />
                        </div>
                    </div>
                </div>

                {/* Financial Summary */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 glass-luxury rounded-luxury">
                        <div className="text-lg font-semibold text-luxury-secondary">
                            {formatCurrency(budget - spent)}
                        </div>
                        <div className="text-xs text-luxury-surface/60">Remaining</div>
                    </div>
                    <div className="text-center p-3 glass-luxury rounded-luxury">
                        <div className="text-lg font-semibold text-luxury-accent">
                            {formatCurrency(spent / 30)}
                        </div>
                        <div className="text-xs text-luxury-surface/60">Daily Average</div>
                    </div>
                </div>

                {/* Status Messages */}
                {isOverBudget && (
                    <div className={cn(
                        'p-4 rounded-luxury border animate-fade-in-up',
                        'bg-luxury-error/10 border-luxury-error/30'
                    )}>
                        <div className="flex items-start gap-3">
                            <AlertTriangle className="h-5 w-5 text-luxury-error mt-0.5" />
                            <div>
                                <p className="text-sm font-medium text-luxury-error mb-1">
                                    Budget Exceeded
                                </p>
                                <p className="text-xs text-luxury-error/80">
                                    You're over budget by {formatCurrency(spent - budget)}. Consider reducing expenses.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {isNearLimit && !isOverBudget && (
                    <div className={cn(
                        'p-4 rounded-luxury border animate-fade-in-up',
                        'bg-luxury-warning/10 border-luxury-warning/30'
                    )}>
                        <div className="flex items-start gap-3">
                            <Target className="h-5 w-5 text-luxury-warning mt-0.5" />
                            <div>
                                <p className="text-sm font-medium text-luxury-warning mb-1">
                                    Budget Alert
                                </p>
                                <p className="text-xs text-luxury-warning/80">
                                    {formatCurrency(budget - spent)} remaining. Monitor your spending closely.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {!isNearLimit && !isOverBudget && (
                    <div className={cn(
                        'p-4 rounded-luxury border animate-fade-in-up',
                        'bg-luxury-success/10 border-luxury-success/30'
                    )}>
                        <div className="flex items-start gap-3">
                            <Crown className="h-5 w-5 text-luxury-success mt-0.5" />
                            <div>
                                <p className="text-sm font-medium text-luxury-success mb-1">
                                    Excellent Progress
                                </p>
                                <p className="text-xs text-luxury-success/80">
                                    You're staying well within budget. Keep up the great work!
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Quick Actions */}
                <div className="flex gap-2 mt-6">
                    <Link to="/add-expense" className="flex-1">
                        <LuxuryButton size="sm" variant="outline" className="w-full">
                            <Zap className="h-4 w-4 mr-2" />
                            Add Expense
                        </LuxuryButton>
                    </Link>
                    <Link to="/budget" className="flex-1">
                        <LuxuryButton size="sm" variant="secondary" className="w-full">
                            <TrendingUp className="h-4 w-4 mr-2" />
                            View Details
                        </LuxuryButton>
                    </Link>
                </div>
            </div>
        </LuxuryCard>
    )
}

export default BudgetCard
