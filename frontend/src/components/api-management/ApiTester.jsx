import React, { useState } from 'react'
import {
    TestTube,
    Play,
    Square,
    Code,
    Copy,
    Download,
    Clock,
    CheckCircle,
    XCircle,
    AlertTriangle,
    Eye,
    Settings
} from 'lucide-react'
import { cn } from '../../utils/cn'
import LoadingSpinner from '../ui/LoadingSpinner'

const ApiTester = ({ servicesStatus, onTest }) => {
    const [selectedService, setSelectedService] = useState('AuthService')
    const [selectedEndpoint, setSelectedEndpoint] = useState('/login')
    const [method, setMethod] = useState('POST')
    const [headers, setHeaders] = useState('{\n  "Content-Type": "application/json"\n}')
    const [requestBody, setRequestBody] = useState('{\n  "email": "test@example.com",\n  "password": "password123"\n}')
    const [loading, setLoading] = useState(false)
    const [response, setResponse] = useState(null)
    const [testHistory, setTestHistory] = useState([])

    const services = {
        'AuthService': {
            endpoints: [
                { path: '/login', method: 'POST', description: 'User login' },
                { path: '/register', method: 'POST', description: 'User registration' },
                { path: '/refresh', method: 'POST', description: 'Refresh token' },
                { path: '/logout', method: 'POST', description: 'User logout' },
                { path: '/health', method: 'GET', description: 'Health check' }
            ]
        },
        'ExpenseService': {
            endpoints: [
                { path: '/api/expenses', method: 'GET', description: 'Get expenses' },
                { path: '/api/expenses', method: 'POST', description: 'Create expense' },
                { path: '/api/expenses/{id}', method: 'GET', description: 'Get expense by ID' },
                { path: '/api/expenses/{id}', method: 'PUT', description: 'Update expense' },
                { path: '/api/expenses/{id}', method: 'DELETE', description: 'Delete expense' },
                { path: '/api/expenses/categories', method: 'GET', description: 'Get categories' }
            ]
        },
        'BudgetService': {
            endpoints: [
                { path: '/api/budgets', method: 'GET', description: 'Get budgets' },
                { path: '/api/budgets', method: 'POST', description: 'Create budget' },
                { path: '/api/budgets/{id}', method: 'GET', description: 'Get budget' },
                { path: '/api/budgets/{id}', method: 'PUT', description: 'Update budget' },
                { path: '/api/budgets/alerts', method: 'GET', description: 'Get alerts' }
            ]
        },
        'ProfileService': {
            endpoints: [
                { path: '/api/profile', method: 'GET', description: 'Get profile' },
                { path: '/api/profile', method: 'PUT', description: 'Update profile' },
                { path: '/api/profile/picture', method: 'POST', description: 'Upload picture' },
                { path: '/api/settings', method: 'GET', description: 'Get settings' },
                { path: '/api/settings', method: 'PUT', description: 'Update settings' }
            ]
        },
        'AnalyticsService': {
            endpoints: [
                { path: '/api/analytics/monthly', method: 'GET', description: 'Monthly report' },
                { path: '/api/analytics/trends', method: 'GET', description: 'Spending trends' },
                { path: '/api/analytics/categories', method: 'GET', description: 'Category breakdown' },
                { path: '/api/analytics/forecast', method: 'GET', description: 'Spending forecast' }
            ]
        },
        'AIService': {
            endpoints: [
                { path: '/api/ai/categorize', method: 'POST', description: 'Categorize expense' },
                { path: '/api/ai/tips', method: 'GET', description: 'Get spending tips' },
                { path: '/api/ai/forecast', method: 'POST', description: 'Generate forecast' },
                { path: '/api/ai/anomalies', method: 'GET', description: 'Detect anomalies' }
            ]
        },
        'NotificationService': {
            endpoints: [
                { path: '/api/notifications', method: 'GET', description: 'Get notifications' },
                { path: '/api/notifications', method: 'POST', description: 'Create notification' },
                { path: '/api/notifications/{id}/read', method: 'PUT', description: 'Mark as read' },
                { path: '/api/notifications/preferences', method: 'GET', description: 'Get preferences' }
            ]
        }
    }

    const methods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']

    const getServiceUrl = (serviceName) => {
        const urls = {
            'AuthService': 'http://localhost:8081',
            'ExpenseService': 'http://localhost:8082',
            'BudgetService': 'http://localhost:8083',
            'ProfileService': 'http://localhost:8084',
            'AnalyticsService': 'http://localhost:8085',
            'AIService': 'http://localhost:8086',
            'NotificationService': 'http://localhost:8087'
        }
        return urls[serviceName] || 'http://localhost:8080'
    }

    const handleServiceChange = (serviceName) => {
        setSelectedService(serviceName)
        setSelectedEndpoint(services[serviceName]?.endpoints[0]?.path || '/')
        setMethod(services[serviceName]?.endpoints[0]?.method || 'GET')
    }

    const handleEndpointChange = (endpoint) => {
        setSelectedEndpoint(endpoint.path)
        setMethod(endpoint.method)

        // Auto-populate request body for certain endpoints
        if (endpoint.method === 'POST' || endpoint.method === 'PUT') {
            if (endpoint.path.includes('login')) {
                setRequestBody('{\n  "email": "test@example.com",\n  "password": "password123"\n}')
            } else if (endpoint.path.includes('expense')) {
                setRequestBody('{\n  "title": "Test Expense",\n  "amount": 25.50,\n  "categoryId": "1",\n  "expenseDate": "2025-01-15T10:00:00Z"\n}')
            } else if (endpoint.path.includes('budget')) {
                setRequestBody('{\n  "name": "Monthly Budget",\n  "amount": 2000.00,\n  "period": "MONTHLY"\n}')
            } else {
                setRequestBody('{\n  "name": "Test Data"\n}')
            }
        } else {
            setRequestBody('')
        }
    }

    const executeTest = async () => {
        try {
            setLoading(true)
            setResponse(null)

            const serviceUrl = getServiceUrl(selectedService)
            const fullUrl = `${serviceUrl}${selectedEndpoint}`

            const startTime = Date.now()
            let responseData
            let status = 200
            let error = null

            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000))

                // Simulate different responses based on endpoint
                if (selectedEndpoint.includes('health')) {
                    responseData = { status: 'UP', timestamp: new Date().toISOString() }
                    status = 200
                } else if (selectedEndpoint.includes('login')) {
                    responseData = {
                        token: 'mock-jwt-token-12345',
                        refreshToken: 'mock-refresh-token-67890',
                        user: { id: 1, email: 'test@example.com', name: 'Test User' }
                    }
                    status = 200
                } else if (selectedEndpoint.includes('expenses') && method === 'GET') {
                    responseData = {
                        content: [
                            { id: 1, title: 'Coffee', amount: 4.50, category: { name: 'Food' } },
                            { id: 2, title: 'Gas', amount: 45.00, category: { name: 'Transportation' } }
                        ],
                        totalElements: 2,
                        totalPages: 1
                    }
                    status = 200
                } else {
                    responseData = {
                        message: 'Mock response',
                        timestamp: new Date().toISOString(),
                        data: { mock: true }
                    }
                    status = Math.random() > 0.8 ? 500 : 200
                }
            } catch (err) {
                error = err.message
                status = 500
            }

            const endTime = Date.now()
            const responseTime = endTime - startTime

            const testResult = {
                id: Date.now(),
                timestamp: new Date().toISOString(),
                service: selectedService,
                endpoint: selectedEndpoint,
                method,
                url: fullUrl,
                status,
                responseTime,
                success: !error && status < 400,
                error,
                requestHeaders: headers,
                requestBody,
                responseData
            }

            setResponse(testResult)
            setTestHistory(prev => [testResult, ...prev.slice(0, 9)]) // Keep last 10 tests

        } catch (error) {
            setResponse({
                success: false,
                error: error.message,
                timestamp: new Date().toISOString()
            })
        } finally {
            setLoading(false)
        }
    }

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text)
    }

    const formatResponse = (data) => {
        try {
            return JSON.stringify(data, null, 2)
        } catch {
            return String(data)
        }
    }

    return (
        <div className="space-y-6">
            {/* Test Configuration */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Service & Endpoint Selection */}
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">Service</label>
                        <select
                            value={selectedService}
                            onChange={(e) => handleServiceChange(e.target.value)}
                            className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                        >
                            {Object.keys(services).map((service) => (
                                <option key={service} value={service}>
                                    {service.replace('Service', '')}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">Endpoint</label>
                        <select
                            value={selectedEndpoint}
                            onChange={(e) => {
                                const endpoint = services[selectedService].endpoints.find(ep => ep.path === e.target.value)
                                if (endpoint) handleEndpointChange(endpoint)
                            }}
                            className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                        >
                            {services[selectedService]?.endpoints.map((endpoint) => (
                                <option key={endpoint.path} value={endpoint.path}>
                                    {endpoint.method} {endpoint.path}
                                </option>
                            ))}
                        </select>
                        <p className="text-xs text-luxury-surface/60 mt-1">
                            {services[selectedService]?.endpoints.find(ep => ep.path === selectedEndpoint)?.description}
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">Method</label>
                        <select
                            value={method}
                            onChange={(e) => setMethod(e.target.value)}
                            className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                        >
                            {methods.map((m) => (
                                <option key={m} value={m}>
                                    {m}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* URL Display */}
                <div>
                    <label className="block text-sm font-medium text-luxury-surface mb-2">Request URL</label>
                    <div className="flex">
                        <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-luxury-glass-border bg-luxury-glass text-luxury-surface text-sm">
                            {method}
                        </span>
                        <input
                            type="text"
                            value={`${getServiceUrl(selectedService)}${selectedEndpoint}`}
                            readOnly
                            className="flex-1 p-3 bg-luxury-background border border-luxury-glass-border rounded-r-lg text-luxury-surface text-sm"
                        />
                        <button
                            onClick={() => copyToClipboard(`${getServiceUrl(selectedService)}${selectedEndpoint}`)}
                            className="px-3 text-luxury-surface/60 hover:text-luxury-secondary transition-colors"
                        >
                            <Copy className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Execute Button */}
                <div className="flex flex-col justify-end">
                    <button
                        onClick={executeTest}
                        disabled={loading}
                        className="luxury-button w-full"
                    >
                        {loading ? (
                            <LoadingSpinner size="small" />
                        ) : (
                            <>
                                <Play className="w-4 h-4 mr-2" />
                                Execute Test
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Request Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Headers */}
                <div>
                    <label className="block text-sm font-medium text-luxury-surface mb-2">Headers</label>
                    <textarea
                        value={headers}
                        onChange={(e) => setHeaders(e.target.value)}
                        rows={8}
                        className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface font-mono text-sm"
                        placeholder="Enter request headers..."
                    />
                </div>

                {/* Request Body */}
                <div>
                    <label className="block text-sm font-medium text-luxury-surface mb-2">Request Body</label>
                    <textarea
                        value={requestBody}
                        onChange={(e) => setRequestBody(e.target.value)}
                        rows={8}
                        className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface font-mono text-sm"
                        placeholder="Enter request body..."
                    />
                </div>
            </div>

            {/* Response */}
            {response && (
                <div className="luxury-card">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Code className="w-5 h-5 text-luxury-secondary" />
                            <h4 className="text-lg font-semibold text-luxury-secondary">Response</h4>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-luxury-surface/60" />
                                <span className="text-sm text-luxury-surface/60">
                                    {response.responseTime}ms
                                </span>
                            </div>
                            <div className={cn(
                                'flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium',
                                response.success
                                    ? 'bg-luxury-success/20 text-luxury-success'
                                    : 'bg-red-400/20 text-red-400'
                            )}>
                                {response.success ? (
                                    <CheckCircle className="w-4 h-4" />
                                ) : (
                                    <XCircle className="w-4 h-4" />
                                )}
                                {response.status || 'Error'}
                            </div>
                            <button
                                onClick={() => copyToClipboard(formatResponse(response.responseData))}
                                className="text-luxury-surface/60 hover:text-luxury-secondary transition-colors"
                            >
                                <Copy className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="bg-luxury-background rounded-lg p-4">
                        <pre className="text-sm text-luxury-surface font-mono overflow-x-auto">
                            {formatResponse(response.responseData)}
                        </pre>
                    </div>

                    {response.error && (
                        <div className="mt-4 p-4 bg-red-400/10 border border-red-400/30 rounded-lg">
                            <div className="flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-red-400" />
                                <span className="text-red-400 font-medium">Error</span>
                            </div>
                            <p className="text-red-400/80 text-sm mt-1">{response.error}</p>
                        </div>
                    )}
                </div>
            )}

            {/* Test History */}
            {testHistory.length > 0 && (
                <div className="luxury-card">
                    <div className="flex items-center gap-2 mb-4">
                        <Clock className="w-5 h-5 text-luxury-secondary" />
                        <h4 className="text-lg font-semibold text-luxury-secondary">Test History</h4>
                    </div>
                    <div className="space-y-3">
                        {testHistory.map((test) => (
                            <div key={test.id} className="flex items-center justify-between p-3 glass-dark rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        'w-2 h-2 rounded-full',
                                        test.success ? 'bg-luxury-success' : 'bg-red-400'
                                    )} />
                                    <div>
                                        <p className="text-sm font-medium text-luxury-surface">
                                            {test.method} {test.endpoint}
                                        </p>
                                        <p className="text-xs text-luxury-surface/60">
                                            {test.service} • {new Date(test.timestamp).toLocaleTimeString()}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={cn(
                                        'text-xs px-2 py-1 rounded',
                                        test.success
                                            ? 'bg-luxury-success/20 text-luxury-success'
                                            : 'bg-red-400/20 text-red-400'
                                    )}>
                                        {test.status}
                                    </span>
                                    <span className="text-xs text-luxury-surface/60">
                                        {test.responseTime}ms
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default ApiTester
