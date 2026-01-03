import * as React from "react"
import { cn } from "../../utils/cn"

const Button = React.forwardRef(
    (
        {
            className,
            variant = "default",
            size = "default",
            children,
            disabled,
            ...props
        },
        ref
    ) => {
        const baseClasses =
            "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]"

        const variants = {
            default:
                "bg-blue-600 text-white shadow-md hover:bg-blue-700",
            destructive:
                "bg-red-600 text-white shadow-md hover:bg-red-700",
            outline:
                "border border-gray-300 bg-white text-gray-900 hover:bg-gray-100",
            secondary:
                "bg-gray-200 text-gray-900 hover:bg-gray-300",
            ghost:
                "hover:bg-gray-100 text-gray-900",
            link:
                "text-blue-600 hover:underline"
        }


        const sizes = {
            default: "h-10 px-4 py-2",
            sm: "h-9 px-3 text-xs",
            lg: "h-12 px-8 text-base",
            icon: "h-10 w-10 p-0"
        }

        return (
            <button
                ref={ref}
                disabled={disabled}
                className={cn(
                    baseClasses,
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {children}
            </button>
        )
    }
)

Button.displayName = "Button"

export { Button }
