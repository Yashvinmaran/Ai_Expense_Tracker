import React, { useState, useEffect } from 'react'
import {
    Activity,
    Server,
    CheckCircle,
    AlertTriangle,
    Clock,
    Zap,
    TrendingUp,
    TrendingDown,
    RefreshCw,
    Wifi,
    WifiOff
} from 'lucide-react'
import { cn } from '../../utils/cn'

const ApiHealthDashboard = ({ apiHealth, servicesStatus, onRefresh }) => {
    const [realTimeStatus, setRealTimeStatus] = useState({})
    const [metrics, setMetrics] = useState({
        uptime: 99.9,
        responseTime: 145,
        requestsPerSecond: 24,
        errorRate: 0.1
    })

    useEffect(() => {
        // Simulate real-time metrics updates
        const interval = setInterval(() => {
            setMetrics(prev => ({
                uptime: prev.uptime + (Math.random() - 0.5) * 0.1,
                responseTime: Math.max(50, prev.responseTime + (Math.random() - 0.5) * 20),
                requestsPerSecond: Math.max(0, prev.requestsPerSecond + (Math.random() - 0.5) * 5),
                errorRate: Math.max(0, prev.errorRate + (Math.random() - 0.5) * 0.05)
            }))
        }, 5000)

        return () => clearInterval(interval)
    }, [])

    const getServiceDetails = (serviceName) => {
        const baseServices = {
            'AuthService': {
                port: 8081,
                description: 'User authentication and authorization',
                endpoints: ['/login', '/register', '/refresh', '/logout'],
                features: ['JWT', 'OAuth2', 'MFA']
            },
            'ExpenseService': {
                port: 8082,
                description: 'Expense tracking and management',
                endpoints: ['/expenses', '/categories', '/wallets', '/reports'],
                features: ['CRUD', 'Filtering', 'Bulk Operations']
            },
            'BudgetService': {
                port: 8083,
                description: 'Budget planning and tracking',
                endpoints: ['/budgets', '/alerts', '/goals', '/forecasts'],
                features: ['Alerts', 'Goals', 'Forecasts']
            },
            'ProfileService': {
                port: 8084,
                description: 'User profile and settings management',
                endpoints: ['/profile', '/settings', '/preferences'],
                features: ['Avatar', 'Settings', 'Preferences']
            },
            'AnalyticsService': {
                port: 8085,
                description: 'Analytics and reporting engine',
                endpoints: ['/reports', '/trends', '/insights', '/charts'],
                features: ['Charts', 'Trends', 'Insights']
            },
            'AIService': {
                port: 8086,
                description: 'AI-powered expense insights',
                endpoints: ['/categorize', '/tips', '/forecast', '/analyze'],
                features: ['Smart Categorization', 'Tips', 'Forecasting']
            },
            'NotificationService': {
                port: 8087,
                description: 'Notification and alert system',
                endpoints: ['/notifications', '/alerts', '/preferences'],
                features: ['Real-time', 'Email', 'Push']
            }
        }
        return baseServices[serviceName] || { port: 0, description: 'Unknown service', endpoints: [], features: [] }
    }

    const getHealthColor = (percentage) => {
        if (percentage >= 90) return 'text-luxury-success'
        if (percentage >= 70) return 'text-luxury-warning'
        if (percentage >= 50) return 'text-orange-400'
        return 'text-red-400'
    }

    const getHealthBg = (percentage) => {
        if (percentage >= 90) return 'bg-luxury-success/20'
        if (percentage >= 70) return 'bg-luxury-warning/20'
        if (percentage >= 50) return 'bg-orange-400/20'
        return 'bg-red-400/20'
    }

    return (
        <div className="space-y-6">
            {/* Real-time Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass-dark p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Uptime</p>
                            <p className="text-xl font-bold text-luxury-success">
                                {metrics.uptime.toFixed(1)}%
                            </p>
                        </div>
                        <TrendingUp className="w-6 h-6 text-luxury-success/60" />
                    </div>
                </div>

                <div className="glass-dark p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Avg Response</p>
                            <p className="text-xl font-bold text-luxury-primary">
                                {metrics.responseTime.toFixed(0)}ms
                            </p>
                        </div>
                        <Zap className="w-6 h-6 text-luxury-primary/60" />
                    </div>
                </div>

                <div className="glass-dark p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Requests/sec</p>
                            <p className="text-xl font-bold text-luxury-accent">
                                {metrics.requestsPerSecond.toFixed(1)}
                            </p>
                        </div>
                        <Activity className="w-6 h-6 text-luxury-accent/60" />
                    </div>
                </div>

                <div className="glass-dark p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Error Rate</p>
                            <p className="text-xl font-bold text-red-400">
                                {metrics.errorRate.toFixed(2)}%
                            </p>
                        </div>
                        <TrendingDown className="w-6 h-6 text-red-400/60" />
                    </div>
                </div>
            </div>

            {/* Services Detailed View */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-luxury-secondary">Service Details</h4>
                    <button
                        onClick={onRefresh}
                        className="text-sm text-luxury-secondary hover:text-luxury-accent transition-colors"
                    >
                        <RefreshCw className="w-4 h-4 mr-1" />
                        Refresh All
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {Object.entries(servicesStatus).map(([serviceName, isHealthy]) => {
                        const details = getServiceDetails(serviceName)
                        return (
                            <div
                                key={serviceName}
                                className={cn(
                                    'p-4 rounded-lg border transition-all duration-300',
                                    isHealthy
                                        ? 'border-luxury-success/30 bg-luxury-success/10'
                                        : 'border-red-400/30 bg-red-400/10'
                                )}
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className={cn(
                                            'p-2 rounded-lg',
                                            isHealthy ? 'bg-luxury-success/20' : 'bg-red-400/20'
                                        )}>
                                            <Server className={cn(
                                                'w-5 h-5',
                                                isHealthy ? 'text-luxury-success' : 'text-red-400'
                                            )} />
                                        </div>
                                        <div>
                                            <h5 className="font-medium text-luxury-surface">
                                                {serviceName.replace('Service', '')}
                                            </h5>
                                            <p className="text-sm text-luxury-surface/60">
                                                Port {details.port}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {isHealthy ? (
                                            <Wifi className="w-4 h-4 text-luxury-success" />
                                        ) : (
                                            <WifiOff className="w-4 h-4 text-red-400" />
                                        )}
                                        <span className={cn(
                                            'text-xs px-2 py-1 rounded font-medium',
                                            isHealthy
                                                ? 'bg-luxury-success/20 text-luxury-success'
                                                : 'bg-red-400/20 text-red-400'
                                        )}>
                                            {isHealthy ? 'Online' : 'Offline'}
                                        </span>
                                    </div>
                                </div>

                                <p className="text-sm text-luxury-surface/70 mb-3">
                                    {details.description}
                                </p>

                                <div className="space-y-3">
                                    <div>
                                        <p className="text-xs font-medium text-luxury-surface/60 mb-2">Endpoints</p>
                                        <div className="flex flex-wrap gap-1">
                                            {details.endpoints.map((endpoint) => (
                                                <span
                                                    key={endpoint}
                                                    className="text-xs px-2 py-1 bg-luxury-glass rounded text-luxury-surface/80"
                                                >
                                                    {endpoint}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium text-luxury-surface/60 mb-2">Features</p>
                                        <div className="flex flex-wrap gap-1">
                                            {details.features.map((feature) => (
                                                <span
                                                    key={feature}
                                                    className="text-xs px-2 py-1 bg-luxury-primary/20 text-luxury-primary rounded"
                                                >
                                                    {feature}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Health Trends */}
            <div className="luxury-card">
                <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5 text-luxury-secondary" />
                    <h4 className="text-lg font-semibold text-luxury-secondary">Health Trends (Last 24h)</h4>
                </div>

                <div className="grid grid-cols-7 gap-2">
                    {Array.from({ length: 7 }, (_, i) => {
                        const health = 80 + Math.random() * 20
                        return (
                            <div key={i} className="text-center">
                                <div
                                    className={cn(
                                        'w-full rounded-full mb-2 transition-all duration-500',
                                        getHealthBg(health)
                                    )}
                                    style={{ height: `${health}%`, minHeight: '20px' }}
                                />
                                <p className="text-xs text-luxury-surface/60">
                                    {new Date(Date.now() - (6 - i) * 4 * 60 * 60 * 1000).toLocaleDateString('en-US', {
                                        month: 'short',
                                        day: 'numeric'
                                    })}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default ApiHealthDashboard
