
// ========================================
// Error Boundary Component for React 18
// Modern error handling with luxury UI
// ========================================

import React, { Component } from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'

class ErrorBoundary extends Component {
    constructor(props) {
        super(props)
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null,
            retryCount: 0
        }
    }

    static getDerivedStateFromError(error) {
        // Update state so the next render will show the fallback UI
        return { hasError: true }
    }

    componentDidCatch(error, errorInfo) {
        // Log the error to console in development
        if (import.meta.env.DEV) {
            console.error('ErrorBoundary caught an error:', error, errorInfo)
        }

        this.setState({
            error: error,
            errorInfo: errorInfo
        })

        // Log to error reporting service in production
        if (import.meta.env.PROD) {
            // You can integrate with error reporting services like Sentry, LogRocket, etc.
            console.error('Production Error:', {
                error: error.toString(),
                errorInfo: errorInfo.componentStack,
                timestamp: new Date().toISOString(),
                url: window.location.href,
                userAgent: navigator.userAgent
            })
        }
    }

    handleRetry = () => {
        this.setState(prevState => ({
            hasError: false,
            error: null,
            errorInfo: null,
            retryCount: prevState.retryCount + 1
        }))
    }

    handleGoHome = () => {
        window.location.href = '/'
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-luxury-background px-4">
                    <div className="max-w-md w-full">
                        <div className="glass rounded-luxury p-8 text-center animate-fade-in-up">
                            {/* Error Icon */}
                            <div className="mx-auto mb-6 w-16 h-16 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-full flex items-center justify-center">
                                <AlertTriangle className="w-8 h-8 text-red-400" />
                            </div>

                            {/* Error Title */}
                            <h1 className="text-2xl font-bold text-luxury-surface mb-4">
                                Oops! Something went wrong
                            </h1>

                            {/* Error Description */}
                            <p className="text-gray-300 mb-6 leading-relaxed">
                                We're sorry, but something unexpected happened.
                                Our team has been notified and is working to fix it.
                            </p>

                            {/* Error Details (Development Only) */}
                            {import.meta.env.DEV && this.state.error && (
                                <div className="mb-6 p-4 bg-black/20 rounded-lg text-left">
                                    <h3 className="text-sm font-semibold text-red-400 mb-2">
                                        Error Details (Development):
                                    </h3>
                                    <pre className="text-xs text-gray-400 overflow-auto max-h-32">
                                        {this.state.error.toString()}
                                        {this.state.errorInfo.componentStack}
                                    </pre>
                                </div>
                            )}

                            {/* Retry Count */}
                            {this.state.retryCount > 0 && (
                                <div className="mb-4 text-sm text-gray-400">
                                    Retry attempt: {this.state.retryCount}
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3">
                                <button
                                    onClick={this.handleRetry}
                                    className="flex-1 luxury-button flex items-center justify-center gap-2"
                                    disabled={this.state.retryCount >= 3}
                                >
                                    <RefreshCw className="w-4 h-4" />
                                    Try Again
                                </button>

                                <button
                                    onClick={this.handleGoHome}
                                    className="flex-1 bg-luxury-secondary/20 text-luxury-secondary border border-luxury-secondary/30 px-6 py-3 rounded-luxury font-semibold hover:bg-luxury-secondary/30 transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    <Home className="w-4 h-4" />
                                    Go Home
                                </button>
                            </div>

                            {/* Help Text */}
                            <p className="text-xs text-gray-400 mt-6">
                                If this problem persists, please contact our support team.
                            </p>
                        </div>

                        {/* Decorative Elements */}
                        <div className="mt-8 text-center">
                            <div className="inline-flex items-center gap-2 text-xs text-gray-500">
                                <div className="w-2 h-2 bg-luxury-secondary rounded-full animate-pulse"></div>
                                <span>AI Expense Tracker</span>
                                <div className="w-2 h-2 bg-luxury-primary rounded-full animate-pulse delay-75"></div>
                            </div>
                        </div>
                    </div>
                </div>
            )
        }

        return this.props.children
    }
}

// Functional Error Boundary Component for easier usage
export const SimpleErrorBoundary = ({ children, fallback: Fallback }) => {
    return (
        <ErrorBoundary>
            {children}
            {Fallback && <Fallback />}
        </ErrorBoundary>
    )
}

// Hook for error handling
export const useErrorHandler = () => {
    const [error, setError] = React.useState(null)

    const resetError = React.useCallback(() => {
        setError(null)
    }, [])

    const throwError = React.useCallback((error) => {
        setError(error)
        throw error
    }, [])

    React.useEffect(() => {
        if (error) {
            throw error
        }
    }, [error])

    return { throwError, resetError }
}

// Error display component for inline errors
export const InlineError = ({ error, onRetry, className = '' }) => {
    if (!error) return null

    return (
        <div className={`glass-luxury border border-red-500/30 rounded-luxury p-4 ${className}`}>
            <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                    <h4 className="text-sm font-semibold text-red-400 mb-1">
                        Something went wrong
                    </h4>
                    <p className="text-xs text-gray-300 mb-3">
                        {error.message || 'An unexpected error occurred'}
                    </p>
                    {onRetry && (
                        <button
                            onClick={onRetry}
                            className="text-xs text-luxury-secondary hover:text-luxury-secondary/80 font-medium flex items-center gap-1"
                        >
                            <RefreshCw className="w-3 h-3" />
                            Try again
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ErrorBoundary

