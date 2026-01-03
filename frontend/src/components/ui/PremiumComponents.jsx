import React from 'react'
import { cn } from '../../utils/cn'

const PremiumLoadingSpinner = ({ size = 'md', className }) => {
    const sizeClasses = {
        sm: 'w-6 h-6',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16'
    }

    return (
        <div className="flex items-center justify-center">
            <div
                className={cn(
                    'premium-spinner',
                    sizeClasses[size],
                    className
                )}
            />
        </div>
    )
}

const LuxuryCard = ({
    children,
    className,
    hover = true,
    glow = false,
    gradient = false,
    ...props
}) => {
    return (
        <div
            className={cn(
                'luxury-card',
                hover && 'hover-lift',
                glow && 'animate-glow',
                gradient && 'premium-gradient',
                className
            )}
            {...props}
        >
            {children}
        </div>
    )
}

const LuxuryButton = ({
    children,
    variant = 'primary',
    size = 'md',
    glow = false,
    shimmer = false,
    className,
    disabled = false,
    ...props
}) => {
    const baseClasses = 'luxury-button font-semibold rounded-luxury transition-all duration-300 focus:outline-none'

    const variants = {
        primary: 'bg-luxury-primary text-luxury-secondary hover:bg-luxury-accent',
        secondary: 'bg-luxury-secondary text-luxury-primary hover:bg-luxury-accent',
        accent: 'bg-luxury-accent text-luxury-secondary hover:bg-luxury-primary',
        outline: 'border-2 border-luxury-primary text-luxury-primary hover:bg-luxury-primary hover:text-luxury-secondary',
        ghost: 'text-luxury-surface hover:bg-luxury-glass border border-luxury-glass-border',
        danger: 'bg-luxury-error text-luxury-secondary hover:bg-red-600'
    }

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
        xl: 'px-10 py-5 text-xl'
    }

    const effects = []
    if (glow) effects.push('animate-glow')
    if (shimmer) effects.push('shimmer')

    return (
        <button
            className={cn(
                baseClasses,
                variants[variant],
                sizes[size],
                disabled && 'opacity-50 cursor-not-allowed hover:transform-none',
                ...effects,
                className
            )}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    )
}

const LuxuryInput = ({
    label,
    error,
    icon,
    glow = false,
    className,
    ...props
}) => {
    return (
        <div className="space-y-2">
            {label && (
                <label className="block text-sm font-medium text-luxury-surface">
                    {label}
                </label>
            )}
            <div className="relative">
                {icon && (
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-surface/60">
                        {icon}
                    </div>
                )}
                <input
                    className={cn(
                        'luxury-input w-full',
                        icon && 'pl-10',
                        glow && 'animate-glow',
                        error && 'border-luxury-error focus:ring-luxury-error',
                        className
                    )}
                    {...props}
                />
            </div>
            {error && (
                <p className="text-sm text-luxury-error animate-fade-in-up">
                    {error}
                </p>
            )}
        </div>
    )
}

const LuxurySelect = ({
    label,
    error,
    children,
    className,
    ...props
}) => {
    return (
        <div className="space-y-2">
            {label && (
                <label className="block text-sm font-medium text-luxury-surface">
                    {label}
                </label>
            )}
            <select
                className={cn(
                    'luxury-input w-full appearance-none cursor-pointer',
                    error && 'border-luxury-error focus:ring-luxury-error',
                    className
                )}
                {...props}
            >
                {children}
            </select>
            {error && (
                <p className="text-sm text-luxury-error animate-fade-in-up">
                    {error}
                </p>
            )}
        </div>
    )
}

const LuxuryTextarea = ({
    label,
    error,
    className,
    ...props
}) => {
    return (
        <div className="space-y-2">
            {label && (
                <label className="block text-sm font-medium text-luxury-surface">
                    {label}
                </label>
            )}
            <textarea
                className={cn(
                    'luxury-input w-full resize-none',
                    error && 'border-luxury-error focus:ring-luxury-error',
                    className
                )}
                {...props}
            />
            {error && (
                <p className="text-sm text-luxury-error animate-fade-in-up">
                    {error}
                </p>
            )}
        </div>
    )
}

export {
    PremiumLoadingSpinner,
    LuxuryCard,
    LuxuryButton,
    LuxuryInput,
    LuxurySelect,
    LuxuryTextarea
}
