import React, { useState, useEffect } from 'react'
import {
    Eye,
    Filter,
    Download,
    Search,
    Clock,
    CheckCircle,
    XCircle,
    AlertTriangle,
    Code,
    FileText,
    Trash2,
    RefreshCw
} from 'lucide-react'
import { cn } from '../../utils/cn'
import LoadingSpinner from '../ui/LoadingSpinner'

const RequestViewer = () => {
    const [logs, setLogs] = useState([])
    const [filteredLogs, setFilteredLogs] = useState([])
    const [filter, setFilter] = useState({
        service: '',
        method: '',
        status: '',
        search: ''
    })
    const [selectedLog, setSelectedLog] = useState(null)
    const [loading, setLoading] = useState(false)
    const [autoRefresh, setAutoRefresh] = useState(true)

    useEffect(() => {
        generateMockLogs()

        if (autoRefresh) {
            const interval = setInterval(() => {
                addNewLog()
            }, 5000)

            return () => clearInterval(interval)
        }
    }, [autoRefresh])

    useEffect(() => {
        applyFilters()
    }, [logs, filter])

    const generateMockLogs = () => {
        const mockLogs = []
        const services = ['AuthService', 'ExpenseService', 'BudgetService', 'ProfileService', 'AnalyticsService', 'AIService', 'NotificationService']
        const methods = ['GET', 'POST', 'PUT', 'DELETE']
        const statuses = [200, 201, 400, 404, 500]
        const endpoints = [
            '/api/expenses', '/api/expenses/1', '/api/budgets', '/api/profile',
            '/api/analytics/monthly', '/api/ai/categorize', '/api/notifications'
        ]

        for (let i = 0; i < 50; i++) {
            const timestamp = new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000)
            const service = services[Math.floor(Math.random() * services.length)]
            const method = methods[Math.floor(Math.random() * methods.length)]
            const status = statuses[Math.floor(Math.random() * statuses.length)]
            const endpoint = endpoints[Math.floor(Math.random() * endpoints.length)]

            mockLogs.push(createLogEntry(service, method, endpoint, status, timestamp))
        }

        setLogs(mockLogs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)))
    }

    const createLogEntry = (service, method, endpoint, status, timestamp) => {
        const success = status < 400
        const isError = status >= 400

        return {
            id: Date.now() + Math.random(),
            timestamp: timestamp.toISOString(),
            service,
            method,
            endpoint,
            status,
            responseTime: Math.floor(Math.random() * 1000) + 50,
            success,
            request: {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer mock-token',
                    'User-Agent': 'AI-Expense-Tracker/1.0'
                },
                body: method !== 'GET' ? {
                    data: 'mock request data'
                } : null
            },
            response: {
                headers: {
                    'Content-Type': 'application/json',
                    'X-Response-Time': `${Math.floor(Math.random() * 1000)}ms`
                },
                body: success ? {
                    success: true,
                    data: { id: 1, message: 'Request successful' }
                } : {
                    error: 'Mock error message',
                    status: status,
                    timestamp: new Date().toISOString()
                }
            },
            error: isError ? 'Mock error for testing' : null
        }
    }

    const addNewLog = () => {
        const services = ['AuthService', 'ExpenseService', 'BudgetService', 'ProfileService', 'AnalyticsService', 'AIService', 'NotificationService']
        const methods = ['GET', 'POST', 'PUT', 'DELETE']
        const statuses = [200, 201, 400, 404, 500]
        const endpoints = [
            '/api/expenses', '/api/expenses/1', '/api/budgets', '/api/profile',
            '/api/analytics/monthly', '/api/ai/categorize', '/api/notifications'
        ]

        const service = services[Math.floor(Math.random() * services.length)]
        const method = methods[Math.floor(Math.random() * methods.length)]
        const status = statuses[Math.floor(Math.random() * statuses.length)]
        const endpoint = endpoints[Math.floor(Math.random() * endpoints.length)]

        const newLog = createLogEntry(service, method, endpoint, status, new Date())

        setLogs(prev => [newLog, ...prev.slice(0, 99)]) // Keep last 100 logs
    }

    const applyFilters = () => {
        let filtered = [...logs]

        if (filter.service) {
            filtered = filtered.filter(log => log.service === filter.service)
        }

        if (filter.method) {
            filtered = filtered.filter(log => log.method === filter.method)
        }

        if (filter.status) {
            if (filter.status === 'success') {
                filtered = filtered.filter(log => log.success)
            } else if (filter.status === 'error') {
                filtered = filtered.filter(log => !log.success)
            }
        }

        if (filter.search) {
            const searchTerm = filter.search.toLowerCase()
            filtered = filtered.filter(log =>
                log.service.toLowerCase().includes(searchTerm) ||
                log.endpoint.toLowerCase().includes(searchTerm) ||
                log.method.toLowerCase().includes(searchTerm)
            )
        }

        setFilteredLogs(filtered)
    }

    const clearLogs = () => {
        if (window.confirm('Are you sure you want to clear all logs?')) {
            setLogs([])
            setFilteredLogs([])
            setSelectedLog(null)
        }
    }

    const exportLogs = () => {
        const dataStr = JSON.stringify(filteredLogs, null, 2)
        const dataBlob = new Blob([dataStr], { type: 'application/json' })
        const url = URL.createObjectURL(dataBlob)
        const link = document.createElement('a')
        link.href = url
        link.download = `api-logs-${new Date().toISOString().split('T')[0]}.json`
        link.click()
        URL.revokeObjectURL(url)
    }

    const getStatusColor = (status) => {
        if (status >= 500) return 'text-red-400'
        if (status >= 400) return 'text-orange-400'
        if (status >= 300) return 'text-luxury-warning'
        return 'text-luxury-success'
    }

    const getStatusBg = (status) => {
        if (status >= 500) return 'bg-red-400/20'
        if (status >= 400) return 'bg-orange-400/20'
        if (status >= 300) return 'bg-luxury-warning/20'
        return 'bg-luxury-success/20'
    }

    const formatJson = (obj) => {
        try {
            return JSON.stringify(obj, null, 2)
        } catch {
            return String(obj)
        }
    }

    return (
        <div className="space-y-6">
            {/* Controls */}
            <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">Service</label>
                        <select
                            value={filter.service}
                            onChange={(e) => setFilter(prev => ({ ...prev, service: e.target.value }))}
                            className="w-full p-2 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface text-sm"
                        >
                            <option value="">All Services</option>
                            <option value="AuthService">Auth</option>
                            <option value="ExpenseService">Expense</option>
                            <option value="BudgetService">Budget</option>
                            <option value="ProfileService">Profile</option>
                            <option value="AnalyticsService">Analytics</option>
                            <option value="AIService">AI</option>
                            <option value="NotificationService">Notification</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">Method</label>
                        <select
                            value={filter.method}
                            onChange={(e) => setFilter(prev => ({ ...prev, method: e.target.value }))}
                            className="w-full p-2 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface text-sm"
                        >
                            <option value="">All Methods</option>
                            <option value="GET">GET</option>
                            <option value="POST">POST</option>
                            <option value="PUT">PUT</option>
                            <option value="DELETE">DELETE</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">Status</label>
                        <select
                            value={filter.status}
                            onChange={(e) => setFilter(prev => ({ ...prev, status: e.target.value }))}
                            className="w-full p-2 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface text-sm"
                        >
                            <option value="">All Status</option>
                            <option value="success">Success</option>
                            <option value="error">Error</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">Search</label>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-luxury-surface/40" />
                            <input
                                type="text"
                                value={filter.search}
                                onChange={(e) => setFilter(prev => ({ ...prev, search: e.target.value }))}
                                placeholder="Search logs..."
                                className="w-full pl-10 pr-3 py-2 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface text-sm"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-end gap-2">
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
                        onClick={addNewLog}
                        className="luxury-button text-sm"
                        disabled={loading}
                    >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Add Log
                    </button>

                    <button
                        onClick={exportLogs}
                        className="luxury-button text-sm"
                    >
                        <Download className="w-4 h-4 mr-2" />
                        Export
                    </button>

                    <button
                        onClick={clearLogs}
                        className="luxury-button text-sm border-red-400/30 text-red-400 hover:bg-red-400/20"
                    >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Clear
                    </button>
                </div>
            </div>

            {/* Log Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass-dark p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-luxury-secondary">{filteredLogs.length}</p>
                    <p className="text-sm text-luxury-surface/60">Total Logs</p>
                </div>
                <div className="glass-dark p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-luxury-success">
                        {filteredLogs.filter(log => log.success).length}
                    </p>
                    <p className="text-sm text-luxury-surface/60">Success</p>
                </div>
                <div className="glass-dark p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-red-400">
                        {filteredLogs.filter(log => !log.success).length}
                    </p>
                    <p className="text-sm text-luxury-surface/60">Errors</p>
                </div>
                <div className="glass-dark p-4 rounded-lg text-center">
                    <p className="text-2xl font-bold text-luxury-primary">
                        {filteredLogs.length > 0
                            ? Math.round(filteredLogs.reduce((sum, log) => sum + log.responseTime, 0) / filteredLogs.length)
                            : 0
                        }ms
                    </p>
                    <p className="text-sm text-luxury-surface/60">Avg Response</p>
                </div>
            </div>

            {/* Logs List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Log Entries */}
                <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-luxury-secondary">Request Log</h4>
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                        {filteredLogs.map((log) => (
                            <div
                                key={log.id}
                                onClick={() => setSelectedLog(log)}
                                className={cn(
                                    'p-3 rounded-lg border cursor-pointer transition-all duration-200',
                                    selectedLog?.id === log.id
                                        ? 'border-luxury-secondary bg-luxury-secondary/10'
                                        : 'border-luxury-glass-border bg-luxury-glass hover:bg-luxury-glass/50'
                                )}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className={cn(
                                            'px-2 py-1 rounded text-xs font-medium',
                                            log.method === 'GET' ? 'bg-luxury-success/20 text-luxury-success' :
                                                log.method === 'POST' ? 'bg-luxury-primary/20 text-luxury-primary' :
                                                    log.method === 'PUT' ? 'bg-luxury-warning/20 text-luxury-warning' :
                                                        'bg-red-400/20 text-red-400'
                                        )}>
                                            {log.method}
                                        </span>
                                        <span className="text-sm text-luxury-surface/80">
                                            {log.service.replace('Service', '')}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {log.success ? (
                                            <CheckCircle className="w-4 h-4 text-luxury-success" />
                                        ) : (
                                            <XCircle className="w-4 h-4 text-red-400" />
                                        )}
                                        <span className={cn(
                                            'text-xs px-2 py-1 rounded font-medium',
                                            getStatusBg(log.status)
                                        )}>
                                            {log.status}
                                        </span>
                                    </div>
                                </div>
                                <p className="text-sm text-luxury-surface/60 truncate">{log.endpoint}</p>
                                <div className="flex items-center gap-2 mt-1">
                                    <Clock className="w-3 h-3 text-luxury-surface/40" />
                                    <span className="text-xs text-luxury-surface/40">
                                        {log.responseTime}ms
                                    </span>
                                    <span className="text-xs text-luxury-surface/40">
                                        {new Date(log.timestamp).toLocaleTimeString()}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Detailed View */}
                <div>
                    <h4 className="text-lg font-semibold text-luxury-secondary mb-4">Details</h4>
                    {selectedLog ? (
                        <div className="space-y-4">
                            {/* Request */}
                            <div className="luxury-card">
                                <div className="flex items-center gap-2 mb-3">
                                    <Code className="w-4 h-4 text-luxury-primary" />
                                    <span className="font-medium text-luxury-primary">Request</span>
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-xs text-luxury-surface/60 mb-1">URL</p>
                                        <p className="text-sm text-luxury-surface font-mono">{selectedLog.endpoint}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-luxury-surface/60 mb-1">Headers</p>
                                        <pre className="text-xs text-luxury-surface/80 bg-luxury-background p-2 rounded font-mono overflow-x-auto">
                                            {formatJson(selectedLog.request.headers)}
                                        </pre>
                                    </div>
                                    {selectedLog.request.body && (
                                        <div>
                                            <p className="text-xs text-luxury-surface/60 mb-1">Body</p>
                                            <pre className="text-xs text-luxury-surface/80 bg-luxury-background p-2 rounded font-mono overflow-x-auto">
                                                {formatJson(selectedLog.request.body)}
                                            </pre>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Response */}
                            <div className="luxury-card">
                                <div className="flex items-center gap-2 mb-3">
                                    <FileText className="w-4 h-4 text-luxury-success" />
                                    <span className="font-medium text-luxury-success">Response</span>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-4">
                                        <div className={cn(
                                            'px-2 py-1 rounded text-sm font-medium',
                                            getStatusBg(selectedLog.status)
                                        )}>
                                            {selectedLog.status}
                                        </div>
                                        <span className="text-sm text-luxury-surface/60">
                                            {selectedLog.responseTime}ms
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-xs text-luxury-surface/60 mb-1">Headers</p>
                                        <pre className="text-xs text-luxury-surface/80 bg-luxury-background p-2 rounded font-mono overflow-x-auto">
                                            {formatJson(selectedLog.response.headers)}
                                        </pre>
                                    </div>
                                    <div>
                                        <p className="text-xs text-luxury-surface/60 mb-1">Body</p>
                                        <pre className="text-xs text-luxury-surface/80 bg-luxury-background p-2 rounded font-mono overflow-x-auto">
                                            {formatJson(selectedLog.response.body)}
                                        </pre>
                                    </div>
                                </div>
                            </div>

                            {selectedLog.error && (
                                <div className="luxury-card border-red-400/30 bg-red-400/10">
                                    <div className="flex items-center gap-2 mb-2">
                                        <AlertTriangle className="w-4 h-4 text-red-400" />
                                        <span className="font-medium text-red-400">Error</span>
                                    </div>
                                    <p className="text-sm text-red-400/80">{selectedLog.error}</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="text-center py-8 text-luxury-surface/60">
                            <Eye className="w-8 h-8 mx-auto mb-2" />
                            <p>Select a log entry to view details</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default RequestViewer
