import React from 'react'

const LoadingSpinner = ({
    size = 'medium',
    color = 'luxury',
    className = '',
    text = 'Loading...',
    showText = false
}) => {
    const sizeClasses = {
        small: 'w-6 h-6',
        medium: 'w-8 h-8',
        large: 'w-12 h-12',
        xlarge: 'w-16 h-16'
    }

    const colorClasses = {
        luxury: 'border-luxury-secondary',
        primary: 'border-luxury-primary',
        accent: 'border-luxury-accent',
        white: 'border-white'
    }

    const textColorClasses = {
        luxury: 'text-luxury-secondary',
        primary: 'text-luxury-primary',
        accent: 'text-luxury-accent',
        white: 'text-white'
    }

    return (
        <div className={`flex flex-col items-center justify-center gap-3 ${className}`}>
            {/* Premium Spinner */}
            <div
                className={`
          ${sizeClasses[size]} 
          border-2 border-transparent
          ${colorClasses[color]}
          rounded-full 
          animate-luxury-pulse
          relative
        `}
                style={{
                    borderTopColor: 'transparent',
                    borderRightColor: 'transparent',
                    background: `
            conic-gradient(
              from 0deg, 
              transparent, 
              currentColor,
              transparent
            )
          `
                }}
            >
                {/* Inner glow effect */}
                <div
                    className={`
            absolute inset-0.5 
            rounded-full 
            bg-luxury-background/80
            backdrop-blur-sm
          `}
                />
            </div>

            {/* Loading Text */}
            {showText && (
                <div className={`text-sm font-medium ${textColorClasses[color]} animate-pulse`}>
                    {text}
                </div>
            )}

            {/* Decorative Elements */}
            <div className="flex items-center gap-1">
                <div className="w-1 h-1 bg-luxury-secondary rounded-full animate-bounce-gentle" />
                <div className="w-1 h-1 bg-luxury-primary rounded-full animate-bounce-gentle delay-75" />
                <div className="w-1 h-1 bg-luxury-accent rounded-full animate-bounce-gentle delay-150" />
            </div>
        </div>
    )
}

export default LoadingSpinner
