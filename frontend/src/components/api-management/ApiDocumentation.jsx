import React, { useState } from 'react'
import {
    Code,
    Book,
    ExternalLink,
    Copy,
    Search,
    ChevronRight,
    ChevronDown,
    Play,
    Globe,
    Server,
    Lock,
    Key,
    Database,
    FileText,
    Download
} from 'lucide-react'
import { cn } from '../../utils/cn'
import LoadingSpinner from '../ui/LoadingSpinner'

const ApiDocumentation = () => {
    const [activeService, setActiveService] = useState('AuthService')
    const [searchTerm, setSearchTerm] = useState('')
    const [expandedEndpoints, setExpandedEndpoints] = useState({})

    const apiDocs = {
        'AuthService': {
            name: 'Authentication Service',
            version: '1.0.0',
            description: 'Handles user authentication, authorization, and session management',
            baseUrl: 'http://localhost:8081',
            authentication: 'Bearer JWT Token',
            endpoints: [
                {
                    method: 'POST',
                    path: '/api/auth/login',
                    title: 'User Login',
                    description: 'Authenticate user with email and password',
                    parameters: [
                        { name: 'email', type: 'string', required: true, description: 'User email address' },
                        { name: 'password', type: 'string', required: true, description: 'User password' }
                    ],
                    requestBody: {
                        email: 'user@example.com',
                        password: 'password123'
                    },
                    response: {
                        status: 200,
                        body: {
                            token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                            refreshToken: 'refresh-token-here',
                            expiresIn: 3600,
                            user: {
                                id: 1,
                                email: 'user@example.com',
                                name: 'Example User',
                                roles: ['USER']
                            }
                        }
                    },
                    examples: {
                        curl: 'curl -X POST http://localhost:8081/api/auth/login \\\n  -H "Content-Type: application/json" \\\n  -d \'{"email":"user@example.com","password":"password123"}\'',
                        javascript: 'const response = await fetch(\'http://localhost:8081/api/auth/login\', {\n  method: \'POST\',\n  headers: {\n    \'Content-Type\': \'application/json\'\n  },\n  body: JSON.stringify({\n    email: \'user@example.com\',\n    password: \'password123\'\n  })\n});'
                    }
                },
                {
                    method: 'POST',
                    path: '/api/auth/register',
                    title: 'User Registration',
                    description: 'Register a new user account',
                    parameters: [
                        { name: 'email', type: 'string', required: true, description: 'User email address' },
                        { name: 'password', type: 'string', required: true, description: 'User password (min 8 characters)' },
                        { name: 'name', type: 'string', required: true, description: 'Full name' }
                    ],
                    requestBody: {
                        email: 'newuser@example.com',
                        password: 'password123',
                        name: 'Example User'
                    },
                    response: {
                        status: 201,
                        body: {
                            message: 'User registered successfully',
                            userId: 2
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/api/auth/refresh',
                    title: 'Refresh Token',
                    description: 'Refresh expired JWT token',
                    parameters: [
                        { name: 'refreshToken', type: 'string', required: true, description: 'Valid refresh token' }
                    ],
                    response: {
                        status: 200,
                        body: {
                            token: 'new-jwt-token',
                            expiresIn: 3600
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/api/auth/logout',
                    title: 'User Logout',
                    description: 'Logout user and invalidate token',
                    authentication: true,
                    response: {
                        status: 200,
                        body: {
                            message: 'Logged out successfully'
                        }
                    }
                },
                {
                    method: 'GET',
                    path: '/api/auth/health',
                    title: 'Health Check',
                    description: 'Check service health status',
                    response: {
                        status: 200,
                        body: {
                            status: 'UP',
                            timestamp: '2025-01-15T10:30:00Z',
                            uptime: 86400
                        }
                    }
                }
            ]
        },
        'ExpenseService': {
            name: 'Expense Management Service',
            version: '1.0.0',
            description: 'Manages expense tracking, categorization, and reporting',
            baseUrl: 'http://localhost:8082',
            authentication: 'Bearer JWT Token',
            endpoints: [
                {
                    method: 'GET',
                    path: '/api/expenses',
                    title: 'Get Expenses',
                    description: 'Retrieve user expenses with optional filtering',
                    parameters: [
                        { name: 'page', type: 'integer', required: false, description: 'Page number (0-based)', default: '0' },
                        { name: 'size', type: 'integer', required: false, description: 'Page size', default: '10' },
                        { name: 'categoryId', type: 'string', required: false, description: 'Filter by category ID' },
                        { name: 'fromDate', type: 'string', required: false, description: 'Start date (YYYY-MM-DD)' },
                        { name: 'toDate', type: 'string', required: false, description: 'End date (YYYY-MM-DD)' }
                    ],
                    response: {
                        status: 200,
                        body: {
                            content: [
                                {
                                    id: 1,
                                    title: 'Coffee Shop',
                                    amount: 4.50,
                                    currency: 'USD',
                                    category: {
                                        id: 1,
                                        name: 'Food & Dining'
                                    },
                                    expenseDate: '2025-01-15T10:30:00Z',
                                    note: 'Morning coffee',
                                    createdAt: '2025-01-15T10:30:00Z'
                                }
                            ],
                            totalElements: 25,
                            totalPages: 3,
                            size: 10,
                            number: 0
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/api/expenses',
                    title: 'Create Expense',
                    description: 'Create a new expense entry',
                    authentication: true,
                    parameters: [
                        { name: 'title', type: 'string', required: true, description: 'Expense title/description' },
                        { name: 'amount', type: 'number', required: true, description: 'Expense amount' },
                        { name: 'currency', type: 'string', required: false, description: 'Currency code', default: 'USD' },
                        { name: 'categoryId', type: 'string', required: true, description: 'Category ID' },
                        { name: 'expenseDate', type: 'string', required: false, description: 'Expense date (ISO 8601)' }
                    ],
                    requestBody: {
                        title: 'Lunch Restaurant',
                        amount: 25.50,
                        currency: 'USD',
                        categoryId: '1',
                        expenseDate: '2025-01-15T12:00:00Z',
                        note: 'Business lunch'
                    },
                    response: {
                        status: 201,
                        body: {
                            id: 26,
                            title: 'Lunch Restaurant',
                            amount: 25.50,
                            currency: 'USD',
                            category: {
                                id: 1,
                                name: 'Food & Dining'
                            },
                            expenseDate: '2025-01-15T12:00:00Z',
                            note: 'Business lunch',
                            createdAt: '2025-01-15T12:00:00Z'
                        }
                    }
                },
                {
                    method: 'GET',
                    path: '/api/expenses/{id}',
                    title: 'Get Expense by ID',
                    description: 'Retrieve a specific expense by ID',
                    authentication: true,
                    parameters: [
                        { name: 'id', type: 'string', required: true, description: 'Expense ID' }
                    ],
                    response: {
                        status: 200,
                        body: {
                            id: 1,
                            title: 'Coffee Shop',
                            amount: 4.50,
                            currency: 'USD',
                            category: {
                                id: 1,
                                name: 'Food & Dining'
                            },
                            expenseDate: '2025-01-15T10:30:00Z',
                            note: 'Morning coffee',
                            createdAt: '2025-01-15T10:30:00Z',
                            updatedAt: '2025-01-15T10:30:00Z'
                        }
                    }
                },
                {
                    method: 'PUT',
                    path: '/api/expenses/{id}',
                    title: 'Update Expense',
                    description: 'Update an existing expense',
                    authentication: true,
                    parameters: [
                        { name: 'id', type: 'string', required: true, description: 'Expense ID' }
                    ],
                    requestBody: {
                        title: 'Coffee Shop - Updated',
                        amount: 5.00,
                        note: 'Added tip'
                    },
                    response: {
                        status: 200,
                        body: {
                            id: 1,
                            title: 'Coffee Shop - Updated',
                            amount: 5.00,
                            currency: 'USD',
                            category: {
                                id: 1,
                                name: 'Food & Dining'
                            },
                            expenseDate: '2025-01-15T10:30:00Z',
                            note: 'Added tip',
                            createdAt: '2025-01-15T10:30:00Z',
                            updatedAt: '2025-01-15T12:00:00Z'
                        }
                    }
                },
                {
                    method: 'DELETE',
                    path: '/api/expenses/{id}',
                    title: 'Delete Expense',
                    description: 'Delete an expense',
                    authentication: true,
                    parameters: [
                        { name: 'id', type: 'string', required: true, description: 'Expense ID' }
                    ],
                    response: {
                        status: 204,
                        body: null
                    }
                },
                {
                    method: 'GET',
                    path: '/api/expenses/categories',
                    title: 'Get Categories',
                    description: 'Retrieve all expense categories',
                    response: {
                        status: 200,
                        body: [
                            {
                                id: 1,
                                name: 'Food & Dining',
                                description: 'Restaurants, coffee shops, groceries',
                                color: '#FF6B6B'
                            },
                            {
                                id: 2,
                                name: 'Transportation',
                                description: 'Gas, public transport, rideshares',
                                color: '#4ECDC4'
                            }
                        ]
                    }
                }
            ]
        },
        'BudgetService': {
            name: 'Budget Management Service',
            version: '1.0.0',
            description: 'Handles budget planning, tracking, and alerts',
            baseUrl: 'http://localhost:8083',
            authentication: 'Bearer JWT Token',
            endpoints: [
                {
                    method: 'GET',
                    path: '/api/budgets',
                    title: 'Get Budgets',
                    description: 'Retrieve user budgets',
                    authentication: true,
                    response: {
                        status: 200,
                        body: [
                            {
                                id: 1,
                                name: 'Monthly Budget',
                                amount: 2000.00,
                                currency: 'USD',
                                period: 'MONTHLY',
                                spent: 1245.50,
                                remaining: 754.50,
                                status: 'ACTIVE',
                                startDate: '2025-01-01T00:00:00Z',
                                endDate: '2025-01-31T23:59:59Z',
                                categories: [
                                    {
                                        id: 1,
                                        name: 'Food & Dining',
                                        budgeted: 600.00,
                                        spent: 425.30
                                    }
                                ]
                            }
                        ]
                    }
                },
                {
                    method: 'POST',
                    path: '/api/budgets',
                    title: 'Create Budget',
                    description: 'Create a new budget',
                    authentication: true,
                    requestBody: {
                        name: 'Monthly Budget',
                        amount: 2000.00,
                        currency: 'USD',
                        period: 'MONTHLY',
                        startDate: '2025-01-01T00:00:00Z',
                        endDate: '2025-01-31T23:59:59Z',
                        alertThreshold: 80
                    },
                    response: {
                        status: 201,
                        body: {
                            id: 2,
                            name: 'Monthly Budget',
                            amount: 2000.00,
                            currency: 'USD',
                            period: 'MONTHLY',
                            spent: 0,
                            remaining: 2000.00,
                            status: 'ACTIVE',
                            startDate: '2025-01-01T00:00:00Z',
                            endDate: '2025-01-31T23:59:59Z',
                            alertThreshold: 80,
                            createdAt: '2025-01-15T10:30:00Z'
                        }
                    }
                }
            ]
        },
        'AnalyticsService': {
            name: 'Analytics Service',
            version: '1.0.0',
            description: 'Provides analytics, reports, and insights',
            baseUrl: 'http://localhost:8085',
            authentication: 'Bearer JWT Token',
            endpoints: [
                {
                    method: 'GET',
                    path: '/api/analytics/monthly',
                    title: 'Monthly Report',
                    description: 'Generate monthly spending report',
                    authentication: true,
                    parameters: [
                        { name: 'year', type: 'integer', required: true, description: 'Year (YYYY)' },
                        { name: 'month', type: 'integer', required: true, description: 'Month (1-12)' }
                    ],
                    response: {
                        status: 200,
                        body: {
                            year: 2025,
                            month: 1,
                            totalExpenses: 1245.50,
                            totalTransactions: 45,
                            averageTransaction: 27.68,
                            categories: [
                                {
                                    name: 'Food & Dining',
                                    amount: 425.30,
                                    percentage: 34.1,
                                    transactionCount: 15
                                }
                            ],
                            dailyBreakdown: [
                                {
                                    date: '2025-01-01',
                                    amount: 85.20,
                                    transactionCount: 3
                                }
                            ]
                        }
                    }
                }
            ]
        },
        'AIService': {
            name: 'AI Insights Service',
            version: '1.0.0',
            description: 'AI-powered expense insights and categorization',
            baseUrl: 'http://localhost:8086',
            authentication: 'Bearer JWT Token',
            endpoints: [
                {
                    method: 'POST',
                    path: '/api/ai/categorize',
                    title: 'Categorize Expense',
                    description: 'Use AI to categorize an expense',
                    authentication: true,
                    requestBody: {
                        title: 'Coffee Shop',
                        amount: 4.50,
                        note: 'Morning coffee'
                    },
                    response: {
                        status: 200,
                        body: {
                            categoryId: 1,
                            categoryName: 'Food & Dining',
                            confidence: 0.95,
                            alternatives: [
                                { categoryId: 8, categoryName: 'Other', confidence: 0.05 }
                            ]
                        }
                    }
                },
                {
                    method: 'GET',
                    path: '/api/ai/tips',
                    title: 'Get Spending Tips',
                    description: 'Generate AI-powered spending tips',
                    authentication: true,
                    parameters: [
                        { name: 'timeframe', type: 'string', required: false, description: 'Timeframe for analysis', default: '30d' }
                    ],
                    response: {
                        status: 200,
                        body: [
                            {
                                id: 1,
                                title: 'Reduce Food Spending',
                                description: 'Your food expenses are 20% higher than last month. Consider meal planning.',
                                category: 'Food & Dining',
                                priority: 'high',
                                potentialSavings: 150.00
                            }
                        ]
                    }
                }
            ]
        }
    }

    const toggleEndpoint = (serviceId, endpointIndex) => {
        const key = `${serviceId}-${endpointIndex}`
        setExpandedEndpoints(prev => ({
            ...prev,
            [key]: !prev[key]
        }))
    }

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text)
    }

    const getMethodColor = (method) => {
        const colors = {
            'GET': 'bg-luxury-success/20 text-luxury-success',
            'POST': 'bg-luxury-primary/20 text-luxury-primary',
            'PUT': 'bg-luxury-warning/20 text-luxury-warning',
            'DELETE': 'bg-red-400/20 text-red-400',
            'PATCH': 'bg-purple-500/20 text-purple-400'
        }
        return colors[method] || 'bg-luxury-surface/20 text-luxury-surface'
    }

    const filteredServices = Object.entries(apiDocs).filter(([key, service]) =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                <div>
                    <h3 className="text-2xl font-bold text-luxury-secondary mb-2">API Documentation</h3>
                    <p className="text-luxury-surface/70">Interactive API documentation for all backend services</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="luxury-button text-sm">
                        <Download className="w-4 h-4 mr-2" />
                        Export Docs
                    </button>
                    <button className="luxury-button text-sm">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        OpenAPI Spec
                    </button>
                </div>
            </div>

            {/* Search and Service Selection */}
            <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-luxury-surface/40" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search services and endpoints..."
                            className="w-full pl-10 pr-3 py-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                        />
                    </div>
                </div>
                <div>
                    <select
                        value={activeService}
                        onChange={(e) => setActiveService(e.target.value)}
                        className="p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface min-w-48"
                    >
                        {Object.entries(apiDocs).map(([key, service]) => (
                            <option key={key} value={key}>
                                {service.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Service Overview */}
            {apiDocs[activeService] && (
                <div className="luxury-card">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <Server className="w-6 h-6 text-luxury-secondary" />
                                <h4 className="text-xl font-semibold text-luxury-secondary">
                                    {apiDocs[activeService].name}
                                </h4>
                                <span className="px-2 py-1 bg-luxury-glass rounded text-xs text-luxury-surface/80">
                                    v{apiDocs[activeService].version}
                                </span>
                            </div>
                            <p className="text-luxury-surface/70 mb-3">
                                {apiDocs[activeService].description}
                            </p>
                            <div className="flex items-center gap-4 text-sm">
                                <div className="flex items-center gap-2">
                                    <Globe className="w-4 h-4 text-luxury-primary" />
                                    <span className="text-luxury-surface/80">{apiDocs[activeService].baseUrl}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Lock className="w-4 h-4 text-luxury-success" />
                                    <span className="text-luxury-surface/80">{apiDocs[activeService].authentication}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Database className="w-4 h-4 text-luxury-accent" />
                                    <span className="text-luxury-surface/80">{apiDocs[activeService].endpoints.length} endpoints</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Endpoints */}
            {apiDocs[activeService] && (
                <div className="space-y-4">
                    {apiDocs[activeService].endpoints.map((endpoint, index) => {
                        const isExpanded = expandedEndpoints[`${activeService}-${index}`]

                        return (
                            <div key={index} className="luxury-card">
                                <div
                                    onClick={() => toggleEndpoint(activeService, index)}
                                    className="flex items-center justify-between cursor-pointer hover:bg-luxury-glass/30 p-4 rounded-lg transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <span className={cn(
                                            'px-3 py-1 rounded font-medium text-sm',
                                            getMethodColor(endpoint.method)
                                        )}>
                                            {endpoint.method}
                                        </span>
                                        <div>
                                            <h5 className="font-medium text-luxury-surface">{endpoint.title}</h5>
                                            <p className="text-sm text-luxury-surface/60 font-mono">{endpoint.path}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {endpoint.authentication && (
                                            <span className="px-2 py-1 bg-luxury-success/20 text-luxury-success rounded text-xs">
                                                <Key className="w-3 h-3 inline mr-1" />
                                                Auth
                                            </span>
                                        )}
                                        {isExpanded ? (
                                            <ChevronDown className="w-5 h-5 text-luxury-surface/60" />
                                        ) : (
                                            <ChevronRight className="w-5 h-5 text-luxury-surface/60" />
                                        )}
                                    </div>
                                </div>

                                {isExpanded && (
                                    <div className="mt-4 pt-4 border-t border-luxury-glass-border">
                                        <p className="text-luxury-surface/70 mb-4">{endpoint.description}</p>

                                        {/* Parameters */}
                                        {endpoint.parameters && endpoint.parameters.length > 0 && (
                                            <div className="mb-6">
                                                <h6 className="font-medium text-luxury-surface mb-3">Parameters</h6>
                                                <div className="space-y-2">
                                                    {endpoint.parameters.map((param, paramIndex) => (
                                                        <div key={paramIndex} className="flex items-center gap-3 p-2 bg-luxury-background rounded">
                                                            <span className={cn(
                                                                'px-2 py-1 rounded text-xs font-medium',
                                                                param.required
                                                                    ? 'bg-red-400/20 text-red-400'
                                                                    : 'bg-luxury-surface/20 text-luxury-surface/80'
                                                            )}>
                                                                {param.type}
                                                            </span>
                                                            <span className="font-mono text-sm text-luxury-surface">
                                                                {param.name}
                                                            </span>
                                                            {param.required && (
                                                                <span className="text-red-400 text-xs">required</span>
                                                            )}
                                                            {param.default && (
                                                                <span className="text-luxury-surface/60 text-xs">
                                                                    default: {param.default}
                                                                </span>
                                                            )}
                                                            <span className="text-luxury-surface/60 text-sm flex-1">
                                                                {param.description}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Request Body */}
                                        {endpoint.requestBody && (
                                            <div className="mb-6">
                                                <div className="flex items-center gap-2 mb-3">
                                                    <FileText className="w-4 h-4 text-luxury-primary" />
                                                    <h6 className="font-medium text-luxury-surface">Request Body</h6>
                                                </div>
                                                <div className="relative">
                                                    <pre className="text-sm text-luxury-surface/80 bg-luxury-background p-4 rounded-lg font-mono overflow-x-auto">
                                                        {JSON.stringify(endpoint.requestBody, null, 2)}
                                                    </pre>
                                                    <button
                                                        onClick={() => copyToClipboard(JSON.stringify(endpoint.requestBody, null, 2))}
                                                        className="absolute top-2 right-2 text-luxury-surface/60 hover:text-luxury-secondary transition-colors"
                                                    >
                                                        <Copy className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        {/* Response */}
                                        <div className="mb-6">
                                            <div className="flex items-center gap-2 mb-3">
                                                <Play className="w-4 h-4 text-luxury-success" />
                                                <h6 className="font-medium text-luxury-surface">Response</h6>
                                                <span className={cn(
                                                    'px-2 py-1 rounded text-xs font-medium',
                                                    getMethodColor(endpoint.method)
                                                )}>
                                                    {endpoint.response.status}
                                                </span>
                                            </div>
                                            <div className="relative">
                                                <pre className="text-sm text-luxury-surface/80 bg-luxury-background p-4 rounded-lg font-mono overflow-x-auto">
                                                    {JSON.stringify(endpoint.response.body, null, 2)}
                                                </pre>
                                                <button
                                                    onClick={() => copyToClipboard(JSON.stringify(endpoint.response.body, null, 2))}
                                                    className="absolute top-2 right-2 text-luxury-surface/60 hover:text-luxury-secondary transition-colors"
                                                >
                                                    <Copy className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Code Examples */}
                                        {endpoint.examples && (
                                            <div>
                                                <h6 className="font-medium text-luxury-surface mb-3">Code Examples</h6>
                                                <div className="space-y-4">
                                                    {Object.entries(endpoint.examples).map(([lang, code]) => (
                                                        <div key={lang} className="space-y-2">
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-sm font-medium text-luxury-surface/80 capitalize">{lang}</span>
                                                                <button
                                                                    onClick={() => copyToClipboard(code)}
                                                                    className="text-luxury-surface/60 hover:text-luxury-secondary transition-colors"
                                                                >
                                                                    <Copy className="w-3 h-3" />
                                                                </button>
                                                            </div>
                                                            <pre className="text-xs text-luxury-surface/80 bg-luxury-background p-3 rounded-lg font-mono overflow-x-auto">
                                                                {code}
                                                            </pre>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            )}

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="luxury-card text-center">
                    <Book className="w-8 h-8 text-luxury-primary mx-auto mb-2" />
                    <h4 className="font-medium text-luxury-surface mb-1">Interactive Docs</h4>
                    <p className="text-sm text-luxury-surface/60">Click endpoints to expand details</p>
                </div>
                <div className="luxury-card text-center">
                    <Code className="w-8 h-8 text-luxury-accent mx-auto mb-2" />
                    <h4 className="font-medium text-luxury-surface mb-1">Code Examples</h4>
                    <p className="text-sm text-luxury-surface/60">Copy-ready code snippets</p>
                </div>
                <div className="luxury-card text-center">
                    <ExternalLink className="w-8 h-8 text-luxury-success mx-auto mb-2" />
                    <h4 className="font-medium text-luxury-surface mb-1">OpenAPI Spec</h4>
                    <p className="text-sm text-luxury-surface/60">Download complete specification</p>
                </div>
            </div>
        </div>
    )
}

export default ApiDocumentation
