import React, { useState, useEffect } from 'react'
import {
    Settings,
    Server,
    Database,
    Shield,
    Globe,
    Save,
    RefreshCw,
    Copy,
    Check,
    AlertTriangle,
    Edit,
    Eye,
    EyeOff
} from 'lucide-react'
import { cn } from '../../utils/cn'
import LoadingSpinner from '../ui/LoadingSpinner'

const ServiceConfiguration = ({ servicesStatus, onUpdate }) => {
    const [config, setConfig] = useState({})
    const [activeService, setActiveService] = useState('AuthService')
    const [editingField, setEditingField] = useState(null)
    const [loading, setLoading] = useState(false)
    const [saveStatus, setSaveStatus] = useState({})

    const serviceConfigs = {
        'AuthService': {
            name: 'Authentication Service',
            port: 8081,
            status: servicesStatus['AuthService'],
            baseUrl: 'http://localhost:8081',
            description: 'Handles user authentication and authorization',
            config: {
                'jwt.secret': 'my-super-secret-jwt-key-12345',
                'jwt.expiration': '86400',
                'oauth2.enabled': 'true',
                'rate.limit.enabled': 'true',
                'rate.limit.requests': '100',
                'rate.limit.window': '3600',
                'mfa.enabled': 'true',
                'session.timeout': '1800',
                'password.minLength': '8',
                'password.requireUppercase': 'true',
                'password.requireNumbers': 'true',
                'password.requireSymbols': 'true'
            },
            env: {
                'DATABASE_URL': 'jdbc:postgresql://localhost:5432/auth_db',
                'REDIS_URL': 'redis://localhost:6379',
                'SPRING_PROFILES_ACTIVE': 'development'
            }
        },
        'ExpenseService': {
            name: 'Expense Management Service',
            port: 8082,
            status: servicesStatus['ExpenseService'],
            baseUrl: 'http://localhost:8082',
            description: 'Manages expense tracking and categorization',
            config: {
                'expense.maxAmount': '10000',
                'expense.currency.default': 'USD',
                'expense.currency.supported': 'USD,EUR,GBP,JPY',
                'expense.receipt.maxSize': '5242880',
                'expense.receipt.allowedTypes': 'jpg,png,pdf',
                'expense.export.format': 'csv,xlsx,pdf',
                'expense.import.enabled': 'true',
                'expense.validation.strict': 'true',
                'expense.notification.enabled': 'true',
                'bulk.operations.maxSize': '1000',
                'file.upload.maxSize': '10485760'
            },
            env: {
                'DATABASE_URL': 'jdbc:postgresql://localhost:5432/expense_db',
                'FILE_STORAGE_PATH': '/data/files',
                'SPRING_PROFILES_ACTIVE': 'development'
            }
        },
        'BudgetService': {
            name: 'Budget Management Service',
            port: 8083,
            status: servicesStatus['BudgetService'],
            baseUrl: 'http://localhost:8083',
            description: 'Handles budget planning and tracking',
            config: {
                'budget.maxCategories': '50',
                'budget.alert.threshold': '80',
                'budget.alert.enabled': 'true',
                'budget.forecast.enabled': 'true',
                'budget.forecast.days': '30',
                'budget.goals.enabled': 'true',
                'budget.periods': 'weekly,monthly,yearly',
                'budget.notifications.enabled': 'true',
                'budget.sharing.enabled': 'false'
            },
            env: {
                'DATABASE_URL': 'jdbc:postgresql://localhost:5432/budget_db',
                'REDIS_URL': 'redis://localhost:6379',
                'SPRING_PROFILES_ACTIVE': 'development'
            }
        },
        'ProfileService': {
            name: 'Profile Management Service',
            port: 8084,
            status: servicesStatus['ProfileService'],
            baseUrl: 'http://localhost:8084',
            description: 'Manages user profiles and settings',
            config: {
                'profile.avatar.maxSize': '2097152',
                'profile.avatar.allowedTypes': 'jpg,png,gif',
                'profile.privacy.default': 'public',
                'profile.settings.enabled': 'true',
                'profile.notifications.enabled': 'true',
                'profile.export.enabled': 'true',
                'profile.data.retention.days': '365'
            },
            env: {
                'DATABASE_URL': 'jdbc:postgresql://localhost:5432/profile_db',
                'FILE_STORAGE_PATH': '/data/avatars',
                'SPRING_PROFILES_ACTIVE': 'development'
            }
        },
        'AnalyticsService': {
            name: 'Analytics Service',
            port: 8085,
            status: servicesStatus['AnalyticsService'],
            baseUrl: 'http://localhost:8085',
            description: 'Provides analytics and reporting features',
            config: {
                'analytics.cache.enabled': 'true',
                'analytics.cache.duration': '3600',
                'analytics.reports.maxDataPoints': '10000',
                'analytics.export.format': 'pdf,xlsx,csv',
                'analytics.trends.periods': '7d,30d,90d,1y',
                'analytics.charts.maxCategories': '20',
                'analytics.realTime.enabled': 'true'
            },
            env: {
                'DATABASE_URL': 'jdbc:postgresql://localhost:5432/analytics_db',
                'CACHE_SERVER': 'redis://localhost:6379',
                'SPRING_PROFILES_ACTIVE': 'development'
            }
        },
        'AIService': {
            name: 'AI Insights Service',
            port: 8086,
            status: servicesStatus['AIService'],
            baseUrl: 'http://localhost:8086',
            description: 'AI-powered expense insights and categorization',
            config: {
                'ai.categorization.enabled': 'true',
                'ai.categorization.confidence': '0.85',
                'ai.tips.enabled': 'true',
                'ai.tips.frequency': 'daily',
                'ai.forecast.enabled': 'true',
                'ai.forecast.days': '90',
                'ai.anomaly.enabled': 'true',
                'ai.anomaly.sensitivity': 'medium',
                'ai.model.version': 'v2.1'
            },
            env: {
                'OPENAI_API_KEY': 'sk-...',
                'REDIS_URL': 'redis://localhost:6379',
                'MODEL_CACHE_PATH': '/data/models',
                'SPRING_PROFILES_ACTIVE': 'development'
            }
        },
        'NotificationService': {
            name: 'Notification Service',
            port: 8087,
            status: servicesStatus['NotificationService'],
            baseUrl: 'http://localhost:8087',
            description: 'Handles notifications and alerts',
            config: {
                'notification.email.enabled': 'true',
                'notification.push.enabled': 'true',
                'notification.sms.enabled': 'false',
                'notification.batch.size': '100',
                'notification.retry.attempts': '3',
                'notification.retry.delay': '300',
                'notification.retention.days': '30',
                'notification.webhook.enabled': 'true'
            },
            env: {
                'DATABASE_URL': 'jdbc:postgresql://localhost:5432/notification_db',
                'EMAIL_SERVICE': 'smtp.gmail.com',
                'REDIS_URL': 'redis://localhost:6379',
                'SPRING_PROFILES_ACTIVE': 'development'
            }
        }
    }

    useEffect(() => {
        setConfig(serviceConfigs)
    }, [servicesStatus])

    const handleFieldEdit = (serviceKey, fieldKey) => {
        setEditingField(`${serviceKey}.${fieldKey}`)
    }

    const handleFieldSave = (serviceKey, fieldKey, value) => {
        setConfig(prev => ({
            ...prev,
            [serviceKey]: {
                ...prev[serviceKey],
                config: {
                    ...prev[serviceKey].config,
                    [fieldKey]: value
                }
            }
        }))
        setEditingField(null)

        // Simulate save status
        setSaveStatus(prev => ({ ...prev, [`${serviceKey}.${fieldKey}`]: 'saving' }))
        setTimeout(() => {
            setSaveStatus(prev => ({ ...prev, [`${serviceKey}.${fieldKey}`]: 'saved' }))
            setTimeout(() => {
                setSaveStatus(prev => {
                    const newStatus = { ...prev }
                    delete newStatus[`${serviceKey}.${fieldKey}`]
                    return newStatus
                })
            }, 2000)
        }, 500)
    }

    const handleFieldCancel = () => {
        setEditingField(null)
    }

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text)
    }

    const resetToDefaults = (serviceKey) => {
        if (window.confirm(`Reset all configurations for ${serviceConfigs[serviceKey].name} to default values?`)) {
            // In a real implementation, this would call an API
            alert(`Configuration reset for ${serviceConfigs[serviceKey].name}`)
        }
    }

    const testConnection = async (serviceKey) => {
        setLoading(true)
        try {
            // Simulate connection test
            await new Promise(resolve => setTimeout(resolve, 2000))
            alert(`Connection test successful for ${serviceConfigs[serviceKey].name}`)
        } catch (error) {
            alert(`Connection test failed: ${error.message}`)
        } finally {
            setLoading(false)
        }
    }

    const getFieldType = (key) => {
        if (key.includes('enabled') || key.includes('require') || key.includes('strict')) {
            return 'boolean'
        }
        if (key.includes('port') || key.includes('size') || key.includes('timeout') || key.includes('duration') || key.includes('attempts') || key.includes('delay')) {
            return 'number'
        }
        return 'string'
    }

    const renderConfigField = (serviceKey, key, value) => {
        const fieldType = getFieldType(key)
        const isEditing = editingField === `${serviceKey}.${key}`
        const saveStatusKey = `${serviceKey}.${key}`

        if (isEditing) {
            if (fieldType === 'boolean') {
                return (
                    <select
                        value={value}
                        onChange={(e) => handleFieldSave(serviceKey, key, e.target.value)}
                        onBlur={() => handleFieldCancel()}
                        className="w-full p-2 bg-luxury-background border border-luxury-secondary rounded text-luxury-surface text-sm"
                        autoFocus
                    >
                        <option value="true">true</option>
                        <option value="false">false</option>
                    </select>
                )
            } else if (fieldType === 'number') {
                return (
                    <input
                        type="number"
                        value={value}
                        onChange={(e) => handleFieldSave(serviceKey, key, e.target.value)}
                        onBlur={() => handleFieldCancel()}
                        className="w-full p-2 bg-luxury-background border border-luxury-secondary rounded text-luxury-surface text-sm"
                        autoFocus
                    />
                )
            } else {
                return (
                    <input
                        type="text"
                        value={value}
                        onChange={(e) => handleFieldSave(serviceKey, key, e.target.value)}
                        onBlur={() => handleFieldCancel()}
                        className="w-full p-2 bg-luxury-background border border-luxury-secondary rounded text-luxury-surface text-sm"
                        autoFocus
                    />
                )
            }
        }

        return (
            <div className="flex items-center gap-2">
                <span className="text-luxury-surface text-sm">{value}</span>
                <button
                    onClick={() => handleFieldEdit(serviceKey, key)}
                    className="text-luxury-surface/60 hover:text-luxury-secondary transition-colors"
                >
                    <Edit className="w-3 h-3" />
                </button>
                {saveStatus[saveStatusKey] === 'saved' && (
                    <Check className="w-3 h-3 text-luxury-success" />
                )}
                {saveStatus[saveStatusKey] === 'saving' && (
                    <LoadingSpinner size="small" />
                )}
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Service Selection */}
            <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-luxury-surface">Select Service:</label>
                <select
                    value={activeService}
                    onChange={(e) => setActiveService(e.target.value)}
                    className="p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                >
                    {Object.entries(config).map(([key, service]) => (
                        <option key={key} value={key}>
                            {service.name} {service.status ? '(Online)' : '(Offline)'}
                        </option>
                    ))}
                </select>
            </div>

            {/* Service Overview */}
            {config[activeService] && (
                <div className="luxury-card">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className={cn(
                                'w-10 h-10 rounded-full flex items-center justify-center',
                                config[activeService].status
                                    ? 'bg-luxury-success/20'
                                    : 'bg-red-400/20'
                            )}>
                                <Server className={cn(
                                    'w-5 h-5',
                                    config[activeService].status
                                        ? 'text-luxury-success'
                                        : 'text-red-400'
                                )} />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-luxury-secondary">
                                    {config[activeService].name}
                                </h3>
                                <p className="text-luxury-surface/60">
                                    {config[activeService].description}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className={cn(
                                'px-3 py-1 rounded-full text-sm font-medium',
                                config[activeService].status
                                    ? 'bg-luxury-success/20 text-luxury-success'
                                    : 'bg-red-400/20 text-red-400'
                            )}>
                                {config[activeService].status ? 'Online' : 'Offline'}
                            </span>
                            <span className="text-sm text-luxury-surface/60">
                                Port {config[activeService].port}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="flex items-center gap-2">
                            <Globe className="w-4 h-4 text-luxury-primary" />
                            <div>
                                <p className="text-xs text-luxury-surface/60">Base URL</p>
                                <p className="text-sm text-luxury-surface font-mono">
                                    {config[activeService].baseUrl}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Database className="w-4 h-4 text-luxury-accent" />
                            <div>
                                <p className="text-xs text-luxury-surface/60">Database</p>
                                <p className="text-sm text-luxury-surface font-mono">
                                    PostgreSQL
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4 text-luxury-success" />
                            <div>
                                <p className="text-xs text-luxury-surface/60">Security</p>
                                <p className="text-sm text-luxury-surface">
                                    JWT + OAuth2
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={() => testConnection(activeService)}
                            disabled={loading}
                            className="luxury-button text-sm"
                        >
                            {loading ? (
                                <LoadingSpinner size="small" />
                            ) : (
                                <>
                                    <RefreshCw className="w-4 h-4 mr-2" />
                                    Test Connection
                                </>
                            )}
                        </button>
                        <button
                            onClick={() => resetToDefaults(activeService)}
                            className="luxury-button text-sm border-red-400/30 text-red-400 hover:bg-red-400/20"
                        >
                            <Settings className="w-4 h-4 mr-2" />
                            Reset to Defaults
                        </button>
                    </div>
                </div>
            )}

            {/* Configuration Sections */}
            {config[activeService] && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Application Configuration */}
                    <div className="luxury-card">
                        <div className="flex items-center gap-2 mb-4">
                            <Settings className="w-5 h-5 text-luxury-secondary" />
                            <h4 className="text-lg font-semibold text-luxury-secondary">Application Configuration</h4>
                        </div>
                        <div className="space-y-4">
                            {Object.entries(config[activeService].config).map(([key, value]) => (
                                <div key={key} className="space-y-1">
                                    <div className="flex items-center justify-between">
                                        <label className="text-sm font-medium text-luxury-surface/80">
                                            {key}
                                        </label>
                                        <button
                                            onClick={() => copyToClipboard(value)}
                                            className="text-luxury-surface/40 hover:text-luxury-secondary transition-colors"
                                        >
                                            <Copy className="w-3 h-3" />
                                        </button>
                                    </div>
                                    {renderConfigField(activeService, key, value)}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Environment Variables */}
                    <div className="luxury-card">
                        <div className="flex items-center gap-2 mb-4">
                            <Globe className="w-5 h-5 text-luxury-accent" />
                            <h4 className="text-lg font-semibold text-luxury-secondary">Environment Variables</h4>
                        </div>
                        <div className="space-y-4">
                            {Object.entries(config[activeService].env).map(([key, value]) => (
                                <div key={key} className="space-y-1">
                                    <div className="flex items-center justify-between">
                                        <label className="text-sm font-medium text-luxury-surface/80">
                                            {key}
                                        </label>
                                        <button
                                            onClick={() => copyToClipboard(value)}
                                            className="text-luxury-surface/40 hover:text-luxury-secondary transition-colors"
                                        >
                                            <Copy className="w-3 h-3" />
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            value={value}
                                            readOnly
                                            className="flex-1 p-2 bg-luxury-background border border-luxury-glass-border rounded text-luxury-surface text-sm font-mono"
                                        />
                                        <span className={cn(
                                            'px-2 py-1 rounded text-xs',
                                            key.includes('PASSWORD') || key.includes('SECRET') || key.includes('KEY')
                                                ? 'bg-red-400/20 text-red-400'
                                                : 'bg-luxury-success/20 text-luxury-success'
                                        )}>
                                            {key.includes('PASSWORD') || key.includes('SECRET') || key.includes('KEY')
                                                ? 'Sensitive'
                                                : 'Public'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Warning */}
            <div className="luxury-card border-luxury-warning bg-luxury-warning/10">
                <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-luxury-warning" />
                    <div>
                        <p className="text-luxury-warning font-medium">Configuration Changes</p>
                        <p className="text-luxury-warning/80 text-sm">
                            Changes to configuration values require service restart to take effect.
                            Always test configuration changes in a development environment first.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServiceConfiguration
