import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/auth/AuthLayout'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { isValidEmail } from '../utils/cn'

const ForgotPassword = () => {
    const [email, setEmail] = useState('')
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)

    const handleInputChange = (e) => {
        setEmail(e.target.value)
        // Clear error when user starts typing
        if (errors.email) {
            setErrors({})
        }
    }

    const validateForm = () => {
        if (!email) {
            setErrors({ email: 'Email is required' })
            return false
        } else if (!isValidEmail(email)) {
            setErrors({ email: 'Please enter a valid email address' })
            return false
        }
        return true
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) return

        setLoading(true)
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000))
            setSuccess(true)
        } catch (error) {
            setErrors({ submit: 'An unexpected error occurred' })
        } finally {
            setLoading(false)
        }
    }

    if (success) {
        return (
            <AuthLayout>
                <div className="text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                        <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                    </div>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">Check your email</h3>
                    <p className="mt-2 text-sm text-gray-600">
                        We've sent a password reset link to <strong>{email}</strong>
                    </p>
                    <div className="mt-6">
                        <Link to="/login">
                            <Button className="w-full">
                                Back to sign in
                            </Button>
                        </Link>
                    </div>
                </div>
            </AuthLayout>
        )
    }

    return (
        <AuthLayout>
            <div>
                <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">
                    Reset your password
                </h3>
                <p className="text-sm text-gray-600 text-center mb-6">
                    Enter your email address and we'll send you a link to reset your password.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {errors.submit && (
                        <div className="rounded-md bg-red-50 p-4">
                            <p className="text-sm text-red-800">{errors.submit}</p>
                        </div>
                    )}

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email address
                        </label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={handleInputChange}
                            className={errors.email ? 'border-red-500' : ''}
                            placeholder="Enter your email address"
                        />
                        {errors.email && (
                            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <LoadingSpinner className="mr-2" />
                                Sending reset link...
                            </>
                        ) : (
                            'Send reset link'
                        )}
                    </Button>
                </form>

                <div className="mt-6">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">Remember your password?</span>
                        </div>
                    </div>

                    <div className="mt-6">
                        <Link to="/login">
                            <Button variant="outline" className="w-full">
                                Back to sign in
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}

export default ForgotPassword
