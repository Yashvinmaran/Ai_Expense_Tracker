import { LuxuryCard } from '../ui/PremiumComponents'
import { TrendingUp, TrendingDown, ArrowUp, ArrowDown, Minus } from 'lucide-react'
import { cn } from '../../utils/cn'

const StatCard = ({
    title,
    value,
    change,
    changeType,
    trend = 'stable',
    icon,
    gradient = 'from-blue-500 to-purple-600',
    description,
    loading = false
}) => {
    const isIncrease = changeType === 'increase'
    const isWarning = changeType === 'warning'
    const isSuccess = changeType === 'success'

    const getTrendIcon = () => {
        switch (trend) {
            case 'increasing':
                return <TrendingUp className="h-4 w-4" />
            case 'decreasing':
                return <TrendingDown className="h-4 w-4" />
            case 'warning':
                return <ArrowUp className="h-4 w-4" />
            default:
                return <Minus className="h-4 w-4" />
        }
    }

    const getTrendColor = () => {
        if (isWarning) return 'text-luxury-warning'
        if (isSuccess) return 'text-luxury-success'
        if (isIncrease) return 'text-luxury-success'
        return 'text-luxury-error'
    }

    const getTrendBg = () => {
        if (isWarning) return 'bg-luxury-warning/20 border-luxury-warning/30'
        if (isSuccess) return 'bg-luxury-success/20 border-luxury-success/30'
        if (isIncrease) return 'bg-luxury-success/20 border-luxury-success/30'
        return 'bg-luxury-error/20 border-luxury-error/30'
    }

    const getIconGradient = () => {
        const gradientMap = {
            'from-blue-500 to-purple-600': 'bg-gradient-to-br from-blue-500 to-purple-600',
            'from-green-500 to-teal-600': 'bg-gradient-to-br from-green-500 to-teal-600',
            'from-purple-500 to-pink-600': 'bg-gradient-to-br from-purple-500 to-pink-600',
            'from-yellow-500 to-orange-600': 'bg-gradient-to-br from-yellow-500 to-orange-600',
            'from-red-500 to-pink-600': 'bg-gradient-to-br from-red-500 to-pink-600',
            'from-indigo-500 to-blue-600': 'bg-gradient-to-br from-indigo-500 to-blue-600'
        }
        return gradientMap[gradient] || 'bg-gradient-to-br from-blue-500 to-purple-600'
    }

    if (loading) {
        return (
            <LuxuryCard className="p-6">
                <div className="space-y-4">
                    <div className="h-4 bg-luxury-glass rounded w-3/4 animate-pulse" />
                    <div className="h-8 bg-luxury-glass rounded w-1/2 animate-pulse" />
                    <div className="h-4 bg-luxury-glass rounded w-2/3 animate-pulse" />
                </div>
            </LuxuryCard>
        )
    }

    return (
        <LuxuryCard className="group hover-lift relative overflow-hidden">
            {/* Background Gradient Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
                <div className={cn('w-full h-full', getIconGradient())} />
            </div>

            <div className="relative z-10">
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <p className="text-sm font-medium text-luxury-surface/70 mb-2">{title}</p>
                        <p className="text-3xl font-bold text-luxury-secondary mb-1">{value}</p>

                        {description && (
                            <p className="text-xs text-luxury-surface/60 mb-3">{description}</p>
                        )}

                        {change && (
                            <div className={cn(
                                'inline-flex items-center gap-2 px-3 py-1 rounded-luxury border text-xs font-medium',
                                getTrendBg(),
                                getTrendColor()
                            )}>
                                {getTrendIcon()}
                                <span>{change}</span>
                                <span className="text-luxury-surface/60">vs last month</span>
                            </div>
                        )}
                    </div>

                    {/* Icon Container */}
                    <div className={cn(
                        'p-3 rounded-luxury shadow-premium',
                        getIconGradient()
                    )}>
                        <div className="text-white">
                            {icon}
                        </div>
                    </div>
                </div>

                {/* Trend Indicator */}
                <div className="mt-4 pt-4 border-t border-luxury-glass-border">
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-luxury-surface/60">Trend</span>
                        <div className={cn(
                            'flex items-center gap-1 text-xs font-medium',
                            getTrendColor()
                        )}>
                            {getTrendIcon()}
                            <span className="capitalize">{trend}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hover Effect Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-luxury-secondary/0 via-luxury-secondary/5 to-luxury-secondary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </LuxuryCard>
    )
}

export default StatCard
