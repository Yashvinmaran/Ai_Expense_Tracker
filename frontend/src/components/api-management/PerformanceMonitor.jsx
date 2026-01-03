import React, { useState, useEffect } from 'react'
import {
    TrendingUp,
    TrendingDown,
    Activity,
    Zap,
    Clock,
    Server,
    Database,
    Cpu,
    HardDrive,
    Wifi,
    BarChart3,
    AlertTriangle,
    CheckCircle,
    RefreshCw,
    Download,
    Settings
} from 'lucide-react'
import { cn } from '../../utils/cn'
import LoadingSpinner from '../ui/LoadingSpinner'

const PerformanceMonitor = () => {
    const [metrics, setMetrics] = useState({
        services: {},
        system: {
            cpu: 0,
            memory: 0,
            disk: 0,
            network: 0
        },
        realtime: {
            requests: 0,
            responseTime: 0,
            errorRate: 0,
            throughput: 0
        }
    })
    const [timeRange, setTimeRange] = useState('1h')
    const [autoRefresh, setAutoRefresh] = useState(true)
    const [selectedMetric, setSelectedMetric] = useState('responseTime')
    const [loading, setLoading] = useState(false)

    const services = [
        { name: 'AuthService', port: 8081, color: 'bg-blue-500' },
        { name: 'ExpenseService', port: 8082, color: 'bg-green-500' },
        { name: 'BudgetService', port: 8083, color: 'bg-yellow-500' },
        { name: 'ProfileService', port: 8084, color: 'bg-purple-500' },
        { name: 'AnalyticsService', port: 8085, color: 'bg-pink-500' },
        { name: 'AIService', port: 8086, color: 'bg-indigo-500' },
        { name: 'NotificationService', port: 8087, color: 'bg-orange-500' }
    ]

    useEffect(() => {
        generateMetrics()

        if (autoRefresh) {
            const interval = setInterval(() => {
                generateMetrics()
            }, 5000)

            return () => clearInterval(interval)
        }
    }, [autoRefresh, timeRange])

    const generateMetrics = () => {
        // Generate realistic mock metrics
        const serviceMetrics = {}
        const now = Date.now()

        services.forEach(service => {
            serviceMetrics[service.name] = {
                id: service.name,
                name: service.name.replace('Service', ''),
                status: Math.random() > 0.1 ? 'healthy' : 'degraded',
                responseTime: Math.floor(Math.random() * 500) + 50,
                cpuUsage: Math.floor(Math.random() * 80) + 10,
                memoryUsage: Math.floor(Math.random() * 70) + 20,
                requestCount: Math.floor(Math.random() * 1000) + 100,
                errorCount: Math.floor(Math.random() * 10),
                lastUpdated: new Date(now).toISOString(),
                healthScore: Math.floor(Math.random() * 20) + 80
            }
        })

        setMetrics({
            services: serviceMetrics,
            system: {
                cpu: Math.floor(Math.random() * 60) + 20,
                memory: Math.floor(Math.random() * 70) + 25,
                disk: Math.floor(Math.random() * 40) + 30,
                network: Math.floor(Math.random() * 80) + 10
            },
            realtime: {
                requests: Math.floor(Math.random() * 100) + 50,
                responseTime: Math.floor(Math.random() * 200) + 100,
                errorRate: Math.random() * 2,
                throughput: Math.floor(Math.random() * 50) + 25
            }
        })
    }

    const generateChartData = (serviceName, metric, points = 20) => {
        const data = []
        const baseValue = metric === 'responseTime' ? 200 : metric === 'cpuUsage' ? 45 : 30

        for (let i = 0; i < points; i++) {
            const timestamp = new Date(Date.now() - (points - i) * 60000) // 1 minute intervals
            const value = baseValue + (Math.random() - 0.5) * baseValue * 0.4

            data.push({
                timestamp: timestamp.toISOString(),
                value: Math.max(0, value)
            })
        }

        return data
    }

    const getHealthColor = (score) => {
        if (score >= 90) return 'text-luxury-success'
        if (score >= 70) return 'text-luxury-warning'
        if (score >= 50) return 'text-orange-400'
        return 'text-red-400'
    }

    const getHealthBg = (score) => {
        if (score >= 90) return 'bg-luxury-success/20'
        if (score >= 70) return 'bg-luxury-warning/20'
        if (score >= 50) return 'bg-orange-400/20'
        return 'bg-red-400/20'
    }

    const formatNumber = (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
        return num.toString()
    }

    const exportMetrics = () => {
        const data = {
            timestamp: new Date().toISOString(),
            services: metrics.services,
            system: metrics.system,
            realtime: metrics.realtime
        }

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `performance-metrics-${new Date().toISOString().split('T')[0]}.json`
        link.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div className="space-y-6">
            {/* Controls */}
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                <div className="flex items-center gap-4">
                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-1">Time Range</label>
                        <select
                            value={timeRange}
                            onChange={(e) => setTimeRange(e.target.value)}
                            className="p-2 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface text-sm"
                        >
                            <option value="15m">Last 15 minutes</option>
                            <option value="1h">Last hour</option>
                            <option value="24h">Last 24 hours</option>
                            <option value="7d">Last 7 days</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-1">Metric</label>
                        <select
                            value={selectedMetric}
                            onChange={(e) => setSelectedMetric(e.target.value)}
                            className="p-2 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface text-sm"
                        >
                            <option value="responseTime">Response Time</option>
                            <option value="cpuUsage">CPU Usage</option>
                            <option value="memoryUsage">Memory Usage</option>
                            <option value="requestCount">Request Count</option>
                        </select>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setAutoRefresh(!autoRefresh)}
                        className={cn(
                            'luxury-button text-sm',
                            autoRefresh ? 'bg-luxury-success/20 text-luxury-success' : ''
                        )}
                    >
                        <RefreshCw className={cn('w-4 h-4 mr-2', autoRefresh && 'animate-spin')} />
                        Auto Refresh
                    </button>

                    <button
                        onClick={generateMetrics}
                        disabled={loading}
                        className="luxury-button text-sm"
                    >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Refresh
                    </button>

                    <button
                        onClick={exportMetrics}
                        className="luxury-button text-sm"
                    >
                        <Download className="w-4 h-4 mr-2" />
                        Export
                    </button>
                </div>
            </div>

            {/* Real-time Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass-dark p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Active Requests</p>
                            <p className="text-2xl font-bold text-luxury-primary">
                                {metrics.realtime.requests}
                            </p>
                        </div>
                        <Activity className="w-6 h-6 text-luxury-primary/60" />
                    </div>
                    <div className="mt-2 flex items-center">
                        <TrendingUp className="w-3 h-3 text-luxury-success mr-1" />
                        <span className="text-xs text-luxury-success">+12% from last hour</span>
                    </div>
                </div>

                <div className="glass-dark p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Avg Response</p>
                            <p className="text-2xl font-bold text-luxury-accent">
                                {metrics.realtime.responseTime}ms
                            </p>
                        </div>
                        <Clock className="w-6 h-6 text-luxury-accent/60" />
                    </div>
                    <div className="mt-2 flex items-center">
                        <TrendingDown className="w-3 h-3 text-luxury-success mr-1" />
                        <span className="text-xs text-luxury-success">-5% from last hour</span>
                    </div>
                </div>

                <div className="glass-dark p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Error Rate</p>
                            <p className="text-2xl font-bold text-red-400">
                                {metrics.realtime.errorRate.toFixed(2)}%
                            </p>
                        </div>
                        <AlertTriangle className="w-6 h-6 text-red-400/60" />
                    </div>
                    <div className="mt-2 flex items-center">
                        <TrendingDown className="w-3 h-3 text-luxury-success mr-1" />
                        <span className="text-xs text-luxury-success">-0.3% from last hour</span>
                    </div>
                </div>

                <div className="glass-dark p-4 rounded-lg">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-luxury-surface/60 text-sm">Throughput</p>
                            <p className="text-2xl font-bold text-luxury-success">
                                {metrics.realtime.throughput}/s
                            </p>
                        </div>
                        <Zap className="w-6 h-6 text-luxury-success/60" />
                    </div>
                    <div className="mt-2 flex items-center">
                        <TrendingUp className="w-3 h-3 text-luxury-success mr-1" />
                        <span className="text-xs text-luxury-success">+8% from last hour</span>
                    </div>
                </div>
            </div>

            {/* System Resources */}
            <div className="luxury-card">
                <div className="flex items-center gap-2 mb-4">
                    <Server className="w-5 h-5 text-luxury-secondary" />
                    <h4 className="text-lg font-semibold text-luxury-secondary">System Resources</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Cpu className="w-4 h-4 text-luxury-primary" />
                            <span className="text-sm text-luxury-surface">CPU Usage</span>
                        </div>
                        <div className="w-full bg-luxury-background rounded-full h-2">
                            <div
                                className="bg-luxury-primary h-2 rounded-full transition-all duration-500"
                                style={{ width: `${metrics.system.cpu}%` }}
                            />
                        </div>
                        <span className="text-xs text-luxury-surface/60">{metrics.system.cpu}%</span>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <HardDrive className="w-4 h-4 text-luxury-accent" />
                            <span className="text-sm text-luxury-surface">Memory</span>
                        </div>
                        <div className="w-full bg-luxury-background rounded-full h-2">
                            <div
                                className="bg-luxury-accent h-2 rounded-full transition-all duration-500"
                                style={{ width: `${metrics.system.memory}%` }}
                            />
                        </div>
                        <span className="text-xs text-luxury-surface/60">{metrics.system.memory}%</span>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Database className="w-4 h-4 text-luxury-warning" />
                            <span className="text-sm text-luxury-surface">Disk Usage</span>
                        </div>
                        <div className="w-full bg-luxury-background rounded-full h-2">
                            <div
                                className="bg-luxury-warning h-2 rounded-full transition-all duration-500"
                                style={{ width: `${metrics.system.disk}%` }}
                            />
                        </div>
                        <span className="text-xs text-luxury-surface/60">{metrics.system.disk}%</span>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Wifi className="w-4 h-4 text-luxury-success" />
                            <span className="text-sm text-luxury-surface">Network</span>
                        </div>
                        <div className="w-full bg-luxury-background rounded-full h-2">
                            <div
                                className="bg-luxury-success h-2 rounded-full transition-all duration-500"
                                style={{ width: `${metrics.system.network}%` }}
                            />
                        </div>
                        <span className="text-xs text-luxury-surface/60">{metrics.system.network}%</span>
                    </div>
                </div>
            </div>

            {/* Service Performance */}
            <div className="luxury-card">
                <div className="flex items-center gap-2 mb-4">
                    <BarChart3 className="w-5 h-5 text-luxury-secondary" />
                    <h4 className="text-lg font-semibold text-luxury-secondary">Service Performance</h4>
                </div>
                <div className="space-y-4">
                    {Object.entries(metrics.services).map(([serviceName, data]) => (
                        <div key={serviceName} className="glass-dark p-4 rounded-lg">
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        'w-3 h-3 rounded-full',
                                        data.status === 'healthy' ? 'bg-luxury-success' : 'bg-red-400'
                                    )} />
                                    <span className="font-medium text-luxury-surface">{data.name}</span>
                                    <span className="text-xs text-luxury-surface/60">Port {services.find(s => s.name === serviceName)?.port}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="text-sm text-luxury-surface/60">Health Score</p>
                                        <p className={cn('font-medium', getHealthColor(data.healthScore))}>
                                            {data.healthScore}%
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-luxury-surface/60">Response Time</p>
                                        <p className="font-medium text-luxury-surface">{data.responseTime}ms</p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div>
                                    <p className="text-xs text-luxury-surface/60 mb-1">CPU Usage</p>
                                    <div className="w-full bg-luxury-background rounded-full h-1.5">
                                        <div
                                            className="bg-luxury-primary h-1.5 rounded-full transition-all duration-500"
                                            style={{ width: `${data.cpuUsage}%` }}
                                        />
                                    </div>
                                    <span className="text-xs text-luxury-surface/60">{data.cpuUsage}%</span>
                                </div>

                                <div>
                                    <p className="text-xs text-luxury-surface/60 mb-1">Memory Usage</p>
                                    <div className="w-full bg-luxury-background rounded-full h-1.5">
                                        <div
                                            className="bg-luxury-accent h-1.5 rounded-full transition-all duration-500"
                                            style={{ width: `${data.memoryUsage}%` }}
                                        />
                                    </div>
                                    <span className="text-xs text-luxury-surface/60">{data.memoryUsage}%</span>
                                </div>

                                <div>
                                    <p className="text-xs text-luxury-surface/60 mb-1">Requests</p>
                                    <p className="text-sm font-medium text-luxury-surface">
                                        {formatNumber(data.requestCount)}
                                    </p>
                                    <p className="text-xs text-luxury-surface/60">Last hour</p>
                                </div>

                                <div>
                                    <p className="text-xs text-luxury-surface/60 mb-1">Errors</p>
                                    <p className="text-sm font-medium text-red-400">
                                        {data.errorCount}
                                    </p>
                                    <p className="text-xs text-luxury-surface/60">
                                        {(data.errorCount / data.requestCount * 100).toFixed(2)}% rate
                                    </p>
                                </div>
                            </div>

                            {/* Mini Chart */}
                            <div className="mt-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xs text-luxury-surface/60">
                                        {selectedMetric.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                                    </span>
                                    <span className="text-xs text-luxury-surface/40">
                                        Last 20 minutes
                                    </span>
                                </div>
                                <div className="flex items-end gap-1 h-8">
                                    {generateChartData(serviceName, selectedMetric, 20).map((point, index) => (
                                        <div
                                            key={index}
                                            className="bg-luxury-secondary/60 rounded-t"
                                            style={{
                                                height: `${(point.value / (selectedMetric === 'responseTime' ? 500 : selectedMetric === 'cpuUsage' ? 100 : 100)) * 100}%`,
                                                width: '2px'
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Performance Alerts */}
            <div className="luxury-card">
                <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle className="w-5 h-5 text-luxury-warning" />
                    <h4 className="text-lg font-semibold text-luxury-secondary">Performance Alerts</h4>
                </div>
                <div className="space-y-3">
                    {Object.entries(metrics.services)
                        .filter(([_, data]) => data.cpuUsage > 80 || data.memoryUsage > 80 || data.errorCount > 5)
                        .map(([serviceName, data]) => (
                            <div key={serviceName} className="flex items-center justify-between p-3 bg-luxury-warning/10 border border-luxury-warning/30 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <AlertTriangle className="w-4 h-4 text-luxury-warning" />
                                    <div>
                                        <p className="text-sm font-medium text-luxury-surface">
                                            {data.name} - Performance Issues Detected
                                        </p>
                                        <p className="text-xs text-luxury-surface/60">
                                            {data.cpuUsage > 80 && 'High CPU usage. '}
                                            {data.memoryUsage > 80 && 'High memory usage. '}
                                            {data.errorCount > 5 && `${data.errorCount} errors in the last hour.`}
                                        </p>
                                    </div>
                                </div>
                                <span className="text-xs text-luxury-warning">
                                    {new Date().toLocaleTimeString()}
                                </span>
                            </div>
                        ))}

                    {Object.entries(metrics.services).every(([_, data]) =>
                        data.cpuUsage <= 80 && data.memoryUsage <= 80 && data.errorCount <= 5
                    ) && (
                            <div className="flex items-center justify-center p-6 text-center">
                                <CheckCircle className="w-8 h-8 text-luxury-success mr-3" />
                                <div>
                                    <p className="text-luxury-success font-medium">All Services Healthy</p>
                                    <p className="text-sm text-luxury-surface/60">No performance issues detected</p>
                                </div>
                            </div>
                        )}
                </div>
            </div>
        </div>
    )
}

export default PerformanceMonitor
