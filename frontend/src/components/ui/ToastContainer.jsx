import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    CheckCircle,
    XCircle,
    AlertTriangle,
    Info,
    X,
    Crown,
    Sparkles
} from 'lucide-react'

const ToastContainer = ({ toasts, removeToast }) => {
    const getToastIcon = (type) => {
        switch (type) {
            case 'success': return <CheckCircle className="h-5 w-5 text-luxury-success" />
            case 'error': return <XCircle className="h-5 w-5 text-luxury-warning" />
            case 'warning': return <AlertTriangle className="h-5 w-5 text-yellow-400" />
            case 'info': return <Info className="h-5 w-5 text-luxury-accent" />
            default: return <Sparkles className="h-5 w-5 text-luxury-accent" />
        }
    }

    const getToastStyle = (type) => {
        switch (type) {
            case 'success':
                return 'bg-premium-gradient/20 border-luxury-success/30 text-luxury-success'
            case 'error':
                return 'bg-gradient-to-r from-red-400/20 to-rose-400/20 border-red-400/30 text-luxury-warning'
            case 'warning':
                return 'bg-gradient-to-r from-yellow-400/20 to-orange-400/20 border-yellow-400/30 text-yellow-400'
            case 'info':
                return 'bg-premium-gradient/20 border-luxury-accent/30 text-luxury-accent'
            default:
                return 'bg-premium-gradient/20 border-luxury-accent/30 text-luxury-accent'
        }
    }

    return (
        <div className="fixed top-4 right-4 z-50 space-y-2">
            <AnimatePresence>
                {toasts.map((toast) => (
                    <motion.div
                        key={toast.id}
                        initial={{ opacity: 0, x: 400, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 400, scale: 0.8 }}
                        transition={{ type: "spring", damping: 20, stiffness: 300 }}
                        className={`
                            min-w-80 max-w-md 
                            border backdrop-blur-sm rounded-luxury p-4 shadow-premium
                            ${getToastStyle(toast.type)}
                        `}
                    >
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 mt-0.5">
                                {getToastIcon(toast.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    {toast.type === 'success' && (
                                        <Crown className="h-4 w-4 text-luxury-success" />
                                    )}
                                    <h4 className="font-luxury font-semibold text-luxury-secondary">
                                        {toast.title ||
                                            (toast.type === 'success' ? 'Success!' :
                                                toast.type === 'error' ? 'Error!' :
                                                    toast.type === 'warning' ? 'Warning!' :
                                                        toast.type === 'info' ? 'Info!' : 'Notification!')
                                        }
                                    </h4>
                                </div>
                                <p className="text-luxury-surface/90 text-sm leading-relaxed">
                                    {toast.message}
                                </p>
                                {toast.action && (
                                    <div className="mt-3">
                                        <button
                                            onClick={() => {
                                                toast.action.handler()
                                                removeToast(toast.id)
                                            }}
                                            className="text-sm font-medium text-luxury-accent hover:text-luxury-secondary transition-colors"
                                        >
                                            {toast.action.label}
                                        </button>
                                    </div>
                                )}
                            </div>
                            <button
                                onClick={() => removeToast(toast.id)}
                                className="flex-shrink-0 p-1 hover:bg-luxury-glass-border/20 rounded-lg transition-colors"
                            >
                                <X className="h-4 w-4 text-luxury-surface/60 hover:text-luxury-surface" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    )
}

export default ToastContainer
