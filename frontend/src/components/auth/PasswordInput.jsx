import { useState } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '../../utils/cn'

const PasswordInput = ({
    className,
    placeholder = 'Password',
    error,
    ...props
}) => {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <div className="relative">
            <Input
                type={showPassword ? 'text' : 'password'}
                placeholder={placeholder}
                className={cn(
                    'pr-10',
                    error && 'border-red-500 focus-visible:ring-red-500',
                    className
                )}
                {...props}
            />
            <button
                type="button"
                className="absolute inset-y-0 right-0 flex items-center pr-3"
                onClick={() => setShowPassword(!showPassword)}
            >
                {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                ) : (
                    <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                )}
            </button>
            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    )
}

export default PasswordInput
