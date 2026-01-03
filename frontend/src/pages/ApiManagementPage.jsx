import React, { useState, useEffect } from 'react'
import { unifiedApi, ApiResponse } from '../services/unifiedApi'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import {
    Server,
    CheckCircle,
    XCircle,
    Activity,
    TestTube,
    Settings,
    Code,
    Database,
    Zap,
    RefreshCw,
    Play,
    AlertTriangle,
    Clock,
    TrendingUp,
    Monitor,
    Wifi,
    WifiOff,
    Globe,
    Heart
} from 'lucide-react'

const ApiManagementPage = () => {
    const [healthStatus, setHealthStatus] = useState(null)
    const [statistics, setStatistics] = useState(null)
    const [serviceStatuses, setServiceStatuses] = useState({})
    const [loading, setLoading] = useState(true)
    const [testResult, setTestResult] = useState(null)
    const [testing, setTesting] = useState(false)
    const [activeTab, setActiveTab] = useState('overview')
    const [recentRequests, setRecentRequests] = useState([])

    useEffect(() => {
        fetchAllData()
        const interval = setInterval(fetchAllData, 30000) // Update every 30 seconds
        return () => clearInterval(interval)
    }, [])

    const fetchAllData = async () => {
        try {
            setLoading(true)

            // Fetch health status and statistics
            const [healthResult, statsResult] = await Promise.all([
                unifiedApi.healthCheck(),
                Promise.resolve(unifiedApi.getStatistics())
            ])

            setHealthStatus(healthResult)
            setStatistics(statsResult)
            setServiceStatuses(unifiedApi.getAllServiceStatuses())

        } catch (error) {
            console.error('Error fetching API management data:', error)
        } finally {
            setLoading(false)
        }
    }

    const testEndpoint = async (service, method, endpoint, data = null) => {
        setTesting(true)
        setTestResult(null)

        const startTime = Date.now()

        try {
            const result = await unifiedApi.testEndpoint(service, method, endpoint, data)
            const duration = Date.now() - startTime

            const testResult = {
                success: result.success,
                service,
                method,
                endpoint,
                duration,
                data: result.data,
                error: result.error,
                timestamp: new Date().toISOString()
            }

            setTestResult(testResult)

            // Add to recent requests
            setRecentRequests(prev => [testResult, ...prev.slice(0, 9)])

        } catch (error) {
            const testResult = {
                success: false,
                service,
                method,
                endpoint,
                duration: Date.now() - startTime,
                error: error.message,
                timestamp: new Date().toISOString()
            }

            setTestResult(testResult)
            setRecentRequests(prev => [testResult, ...prev.slice(0, 9)])
        } finally {
            setTesting(false)
        }
    }

    const getServiceIcon = (serviceName) => {
        const icons = {
            auth: '🔐',
            expense: '💰',
            budget: '📊',
            profile: '👤',
            analytics: '📈',
            ai: '🤖',
            notification: '🔔'
        }
        return icons[serviceName] || '⚙️'
    }

    const getStatusColor = (healthy) => {
        return healthy ? 'text-green-500' : 'text-red-500'
    }

    const getStatusBadge = (healthy) => {
        return healthy
            ? <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Healthy</span>
            : <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">Down</span>
    }

    const formatDuration = (ms) => {
        if (ms < 1000) return `${ms}ms`
        return `${(ms / 1000).toFixed(2)}s`
    }

    const renderOverviewTab = () => (
        <div className="space-y-6">
            {/* Health Overview */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    Service Health Overview
                </h3>

                {healthStatus && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-blue-100">Overall Health</p>
                                    <p className="text-2xl font-bold">{healthStatus.overallHealth.toFixed(1)}%</p>
                                </div>
                                <Heart className="w-8 h-8 text-blue-200" />
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-green-100">Healthy Services</p>
                                    <p className="text-2xl font-bold">{healthStatus.healthyServices}</p>
                                </div>
                                <CheckCircle className="w-8 h-8 text-green-200" />
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-purple-100">Total Services</p>
                                    <p className="text-2xl font-bold">{healthStatus.totalServices}</p>
                                </div>
                                <Server className="w-8 h-8 text-purple-200" />
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-lg">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-orange-100">Uptime</p>
                                    <p className="text-2xl font-bold">{Math.floor(healthStatus.uptime / 1000 / 60)}m</p>
                                </div>
                                <Clock className="w-8 h-8 text-orange-200" />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Individual Service Status */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Monitor className="w-5 h-5 mr-2" />
                    Individual Service Status
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {healthStatus?.services?.map((service) => (
                        <div key={service.service} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center">
                                    <span className="text-2xl mr-2">{getServiceIcon(service.service)}</span>
                                    <span className="font-medium capitalize">{service.service} Service</span>
                                </div>
                                {getStatusBadge(service.healthy)}
                            </div>

                            <div className="text-sm text-gray-600">
                                <p>Status: <span className={getStatusColor(service.healthy)}>{service.status}</span></p>
                                {service.error && (
                                    <p className="text-red-600 mt-1">Error: {service.error}</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Statistics */}
            {statistics && (
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                        <TrendingUp className="w-5 h-5 mr-2" />
                        API Statistics
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-blue-600">{statistics.totalRequests}</p>
                            <p className="text-sm text-gray-600">Total Requests</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-red-600">{statistics.errorCount}</p>
                            <p className="text-sm text-gray-600">Errors</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-green-600">{statistics.successRate}%</p>
                            <p className="text-sm text-gray-600">Success Rate</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-purple-600">{statistics.uptime}s</p>
                            <p className="text-sm text-gray-600">Uptime</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-orange-600">{statistics.averageRequestsPerSecond}</p>
                            <p className="text-sm text-gray-600">Req/Sec</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )

    const renderTesterTab = () => (
        <div className="space-y-6">
            {/* API Tester */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <TestTube className="w-5 h-5 mr-2" />
                    API Endpoint Tester
                </h3>

                <ApiTester
                    onTest={testEndpoint}
                    testing={testing}
                    testResult={testResult}
                />
            </div>

            {/* Test Results */}
            {testResult && (
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold mb-4">Test Result</h3>
                    <TestResultDisplay result={testResult} />
                </div>
            )}

            {/* Recent Requests */}
            {recentRequests.length > 0 && (
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold mb-4">Recent Requests</h3>
                    <RecentRequests requests={recentRequests} />
                </div>
            )}
        </div>
    )

    const renderConfigurationTab = () => (
        <div className="space-y-6">
            {/* Environment Configuration */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Settings className="w-5 h-5 mr-2" />
                    Environment Configuration
                </h3>

                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                API Base URL
                            </label>
                            <input
                                type="text"
                                value={import.meta.env.VITE_API_URL || 'http://localhost:8080'}
                                readOnly
                                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Environment
                            </label>
                            <input
                                type="text"
                                value={import.meta.env.MODE || 'development'}
                                readOnly
                                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Service Endpoints
                        </label>
                        <div className="bg-gray-50 p-4 rounded-md">
                            <pre className="text-sm text-gray-700">
                                {JSON.stringify({
                                    auth: 'http://localhost:8081',
                                    expense: 'http://localhost:8082',
                                    budget: 'http://localhost:8083',
                                    profile: 'http://localhost:8084',
                                    analytics: 'http://localhost:8085',
                                    ai: 'http://localhost:8086',
                                    notification: 'http://localhost:8087'
                                }, null, 2)}
                            </pre>
                        </div>
                    </div>
                </div>
            </div>

            {/* Service Management */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Database className="w-5 h-5 mr-2" />
                    Service Management
                </h3>

                <div className="space-y-4">
                    <button
                        onClick={fetchAllData}
                        disabled={loading}
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                    >
                        <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        Refresh All Services
                    </button>

                    <button
                        onClick={() => unifiedApi.resetStatistics()}
                        className="flex items-center px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
                    >
                        <Zap className="w-4 h-4 mr-2" />
                        Reset Statistics
                    </button>
                </div>
            </div>
        </div>
    )

    if (loading && !healthStatus) {
        return (
            <div className="flex items-center justify-center min-h-96">
                <div className="text-center">
                    <LoadingSpinner size="large" />
                    <p className="text-gray-600 mt-4">Loading API management dashboard...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">API Management</h1>
                    <p className="text-gray-600 mt-2">
                        Monitor and manage all backend service connections
                    </p>
                </div>

                <div className="flex items-center space-x-2">
                    {healthStatus && (
                        <div className="flex items-center space-x-2">
                            {healthStatus.overallHealth >= 70 ? (
                                <Wifi className="w-5 h-5 text-green-500" />
                            ) : (
                                <WifiOff className="w-5 h-5 text-red-500" />
                            )}
                            <span className={`text-sm font-medium ${healthStatus.overallHealth >= 70 ? 'text-green-700' : 'text-red-700'}`}>
                                {healthStatus.overallHealth.toFixed(1)}% Healthy
                            </span>
                        </div>
                    )}

                    <button
                        onClick={fetchAllData}
                        disabled={loading}
                        className="flex items-center px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                    >
                        <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                    {[
                        { id: 'overview', label: 'Overview', icon: Activity },
                        { id: 'tester', label: 'API Tester', icon: TestTube },
                        { id: 'configuration', label: 'Configuration', icon: Settings }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${activeTab === tab.id
                                ? 'border-blue-500 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            <tab.icon className="w-4 h-4 mr-2" />
                            {tab.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Tab Content */}
            <div>
                {activeTab === 'overview' && renderOverviewTab()}
                {activeTab === 'tester' && renderTesterTab()}
                {activeTab === 'configuration' && renderConfigurationTab()}
            </div>
        </div>
    )
}

// Helper Components
const ApiTester = ({ onTest, testing, testResult }) => {
    const [service, setService] = useState('expense')
    const [method, setMethod] = useState('GET')
    const [endpoint, setEndpoint] = useState('/expenses')
    const [requestData, setRequestData] = useState('')

    const handleTest = () => {
        const data = requestData.trim() ? JSON.parse(requestData) : null
        onTest(service, method, endpoint, data)
    }

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Service</label>
                    <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                        <option value="auth">Auth</option>
                        <option value="expense">Expense</option>
                        <option value="budget">Budget</option>
                        <option value="profile">Profile</option>
                        <option value="analytics">Analytics</option>
                        <option value="ai">AI</option>
                        <option value="notification">Notification</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Method</label>
                    <select
                        value={method}
                        onChange={(e) => setMethod(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    >
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                        <option value="PUT">PUT</option>
                        <option value="PATCH">PATCH</option>
                        <option value="DELETE">DELETE</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Endpoint</label>
                    <input
                        type="text"
                        value={endpoint}
                        onChange={(e) => setEndpoint(e.target.value)}
                        placeholder="/endpoint"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    />
                </div>

                <div className="flex items-end">
                    <button
                        onClick={handleTest}
                        disabled={testing}
                        className="w-full flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50"
                    >
                        <Play className="w-4 h-4 mr-2" />
                        Test
                    </button>
                </div>
            </div>

            {(method === 'POST' || method === 'PUT' || method === 'PATCH') && (
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Request Data (JSON)</label>
                    <textarea
                        value={requestData}
                        onChange={(e) => setRequestData(e.target.value)}
                        placeholder='{"key": "value"}'
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md font-mono text-sm"
                    />
                </div>
            )}
        </div>
    )
}

const TestResultDisplay = ({ result }) => {
    const getStatusColor = (success) => {
        return success ? 'text-green-600' : 'text-red-600'
    }

    const getStatusIcon = (success) => {
        return success ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    {getStatusIcon(result.success)}
                    <span className={`font-medium ${getStatusColor(result.success)}`}>
                        {result.success ? 'Success' : 'Failed'}
                    </span>
                </div>
                <span className="text-sm text-gray-500">
                    {result.method} {result.service}/{result.endpoint}
                </span>
                <span className="text-sm text-gray-500">
                    {result.duration}ms
                </span>
            </div>

            {result.error && (
                <div className="bg-red-50 border border-red-200 rounded-md p-4">
                    <p className="text-red-800 text-sm">{result.error}</p>
                </div>
            )}

            {result.data && (
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Response</label>
                    <div className="bg-gray-50 border rounded-md p-4">
                        <pre className="text-sm text-gray-700 overflow-x-auto">
                            {JSON.stringify(result.data, null, 2)}
                        </pre>
                    </div>
                </div>
            )}
        </div>
    )
}

const RecentRequests = ({ requests }) => {
    return (
        <div className="space-y-2">
            {requests.map((request, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                    <div className="flex items-center space-x-3">
                        <span className={`w-2 h-2 rounded-full ${request.success ? 'bg-green-500' : 'bg-red-500'}`} />
                        <span className="font-mono text-sm">
                            {request.method} {request.service}/{request.endpoint}
                        </span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-500">{request.duration}ms</span>
                        <span className="text-xs text-gray-400">
                            {new Date(request.timestamp).toLocaleTimeString()}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ApiManagementPage

