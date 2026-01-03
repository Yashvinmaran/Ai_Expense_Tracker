import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import AuthLayout from '../components/auth/AuthLayout'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import PasswordInput from '../components/auth/PasswordInput'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { isValidEmail } from '../utils/cn'

const Login = () => {
    const { login } = useAuth()
    const location = useLocation()
    const [formData, setFormData] = useState({
        usernameOrEmail: '',
        password: ''
    })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')

    // Check for registration success message in location state
    useEffect(() => {
        if (location.state?.message) {
            setSuccessMessage(location.state.message)
            // Clear the message from location state after reading it
            window.history.replaceState({}, document.title)
        }
    }, [location])

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.usernameOrEmail) {
            newErrors.usernameOrEmail = 'Username or Email is required'
        }

        if (!formData.password) {
            newErrors.password = 'Password is required'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) return

        setLoading(true)
        try {
            const result = await login(formData.usernameOrEmail, formData.password)
            if (!result.success) {
                setErrors({ submit: result.error })
            }
        } catch (error) {
            setErrors({ submit: 'An unexpected error occurred' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthLayout>
            <div>
                <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">
                    Sign in to your account
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {successMessage && (
                        <div className="rounded-md bg-green-50 p-4">
                            <p className="text-sm text-green-800">{successMessage}</p>
                        </div>
                    )}

                    {errors.submit && (
                        <div className="rounded-md bg-red-50 p-4">
                            <p className="text-sm text-red-800">{errors.submit}</p>
                        </div>
                    )}

                    <div>
                        <label htmlFor="usernameOrEmail" className="block text-sm font-medium text-gray-700">
                            Username or Email
                        </label>
                        <Input
                            id="usernameOrEmail"
                            name="usernameOrEmail"
                            type="text"
                            autoComplete="username"
                            value={formData.usernameOrEmail}
                            onChange={handleInputChange}
                            className={errors.usernameOrEmail ? 'border-red-500' : ''}
                            placeholder="Enter your username or email"
                        />
                        {errors.usernameOrEmail && (
                            <p className="mt-1 text-sm text-red-600">{errors.usernameOrEmail}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <PasswordInput
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            error={errors.password}
                            placeholder="Enter your password"
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                                Remember me
                            </label>
                        </div>

                        <div className="text-sm">
                            <Link
                                to="/forgot-password"
                                className="font-medium text-blue-600 hover:text-blue-500"
                            >
                                Forgot your password?
                            </Link>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <LoadingSpinner className="mr-2" />
                                Signing in...
                            </>
                        ) : (
                            'Sign in'
                        )}
                    </Button>
                </form>

                <div className="mt-6">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">New to AI ExpenseTracker?</span>
                        </div>
                    </div>

                    <div className="mt-6">
                        <Link to="/register">
                            <Button variant="outline" className="w-full">
                                Create new account
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </AuthLayout>
    )
}

export default Login
