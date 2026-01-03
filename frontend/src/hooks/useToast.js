import { useState, useCallback, useEffect } from 'react'

let toastCounter = 0

// Global toast registry for standalone functions
const globalToastRegistry = new Set()

/**
 * Register toast functions from React components to global registry
 * This enables service files to dispatch toast notifications
 */
const registerToastFunctions = (toastFunctions) => {
    globalToastRegistry.add(toastFunctions)
    return () => globalToastRegistry.delete(toastFunctions) // Cleanup function
}

/**
 * Dispatch toast notification to all registered components
 */
const dispatchGlobalToast = (type, message, options = {}) => {
    globalToastRegistry.forEach((toastFunctions) => {
        if (toastFunctions[type]) {
            try {
                toastFunctions[type](message, options)
            } catch (error) {
                console.warn('Error dispatching global toast:', error)
            }
        }
    })
}

/**
 * Standalone toast functions for use in service files
 * These work outside React components and dispatch to registered components
 */
export const toast = {
    success: (message, options = {}) => {
        dispatchGlobalToast('success', message, options)
    },
    error: (message, options = {}) => {
        dispatchGlobalToast('error', message, options)
    },
    warning: (message, options = {}) => {
        dispatchGlobalToast('warning', message, options)
    },
    info: (message, options = {}) => {
        dispatchGlobalToast('info', message, options)
    },
    premium: (message, options = {}) => {
        dispatchGlobalToast('premium', message, options)
    },
    add: (toastData) => {
        dispatchGlobalToast('addToast', toastData)
    }
}

export const useToast = () => {
    const [toasts, setToasts] = useState([])

    const addToast = useCallback((toast) => {
        const id = ++toastCounter
        const newToast = {
            id,
            duration: 5000, // 5 seconds default
            ...toast
        }

        setToasts(prev => [...prev, newToast])

        // Auto-remove toast after duration
        setTimeout(() => {
            removeToast(id)
        }, newToast.duration)

        return id
    }, [])

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id))
    }, [])

    const success = useCallback((message, options = {}) => {
        return addToast({
            type: 'success',
            message,
            title: options.title || 'Success!',
            action: options.action,
            duration: options.duration || 4000
        })
    }, [addToast])

    const error = useCallback((message, options = {}) => {
        return addToast({
            type: 'error',
            message,
            title: options.title || 'Error!',
            action: options.action,
            duration: options.duration || 6000
        })
    }, [addToast])

    const warning = useCallback((message, options = {}) => {
        return addToast({
            type: 'warning',
            message,
            title: options.title || 'Warning!',
            action: options.action,
            duration: options.duration || 5000
        })
    }, [addToast])

    const info = useCallback((message, options = {}) => {
        return addToast({
            type: 'info',
            message,
            title: options.title || 'Info',
            action: options.action,
            duration: options.duration || 4000
        })
    }, [addToast])

    const premium = useCallback((message, options = {}) => {
        return addToast({
            type: 'premium',
            message,
            title: options.title || 'Premium Update',
            action: options.action,
            duration: options.duration || 4500
        })
    }, [addToast])

    // Register these toast functions with the global registry
    useEffect(() => {
        const toastFunctions = {
            success,
            error,
            warning,
            info,
            premium,
            addToast
        }
        
        const cleanup = registerToastFunctions(toastFunctions)
        
        // Cleanup on unmount
        return cleanup
    }, [success, error, warning, info, premium, addToast])

    return {
        toasts,
        addToast,
        removeToast,
        success,
        error,
        warning,
        info,
        premium
    }
}

export default useToast
