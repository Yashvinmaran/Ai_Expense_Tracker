import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/authService.js'

const AuthContext = createContext({})

export const useAuthContext = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuthContext must be used within an AuthProvider')
    }
    return context
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        // Check if user is logged in on app start
        checkAuthStatus()
    }, [])

    const checkAuthStatus = async () => {
        try {
            console.log('🔍 Checking authentication status...')
            const token = localStorage.getItem('token')

            if (token) {
                // Token exists, try to get user profile
                // If API call fails, we'll still keep the user logged in with token
                try {
                    const result = await authService.getCurrentUser()
                    console.log('Auth check result:', result)

                    if (result.success && result.data) {
                        setUser(result.data)
                        console.log('✅ User authenticated:', result.data)
                    } else {
                        // API failed but token exists - user is still authenticated
                        // Parse token to get basic user info
                        const userFromToken = parseTokenPayload(token)
                        if (userFromToken) {
                            setUser({
                                username: userFromToken.sub || userFromToken.username,
                                email: userFromToken.email
                            })
                            console.log('✅ User authenticated from token:', userFromToken)
                        } else {
                            // Token exists but can't parse - treat as authenticated
                            console.log('✅ Token exists, user authenticated')
                            setUser({ authenticated: true })
                        }
                    }
                } catch (apiError) {
                    // API call failed, but token exists - user is still authenticated
                    console.warn('⚠️ API call failed but token exists:', apiError.message)
                    const userFromToken = parseTokenPayload(token)
                    if (userFromToken) {
                        setUser({
                            username: userFromToken.sub || userFromToken.username,
                            email: userFromToken.email
                        })
                        console.log('✅ User authenticated from token after API error')
                    } else {
                        // Token exists - keep user authenticated
                        console.log('✅ Token exists, user authenticated (fallback)')
                        setUser({ authenticated: true })
                    }
                }
            } else {
                console.log('ℹ️ No token found, user not authenticated')
            }
        } catch (error) {
            console.error('❌ Auth check failed:', error)
            // Only clear tokens if there's a critical error
            localStorage.removeItem('token')
            localStorage.removeItem('refreshToken')
            setError(error.message || 'Authentication check failed')
        } finally {
            setLoading(false)
        }
    }

    // Helper function to parse JWT token payload
    const parseTokenPayload = (token) => {
        try {
            const base64Url = token.split('.')[1]
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
            const jsonPayload = decodeURIComponent(
                atob(base64)
                    .split('')
                    .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            )
            return JSON.parse(jsonPayload)
        } catch (error) {
            console.warn('⚠️ Failed to parse token payload:', error)
            return null
        }
    }

    const login = async (usernameOrEmail, password) => {
        try {
            console.log('🔐 Attempting login...')
            setError(null)

            const result = await authService.login(usernameOrEmail, password)
            console.log('Login result:', result)

            if (result.success && result.data) {
                // Store tokens
                localStorage.setItem('token', result.data.accessToken)
                if (result.data.refreshToken) {
                    localStorage.setItem('refreshToken', result.data.refreshToken)
                }

                // Set user data from response or parse from token
                const userData = result.data.user || {
                    username: usernameOrEmail.includes('@') ? usernameOrEmail : usernameOrEmail,
                    email: usernameOrEmail.includes('@') ? usernameOrEmail : undefined
                }
                setUser(userData)

                console.log('✅ Login successful')
                return { success: true, data: result.data }
            } else {
                throw new Error(result.error || 'Login failed')
            }
        } catch (error) {
            console.error('❌ Login failed:', error)
            const message = error.message || 'Login failed'
            setError(message)
            return { success: false, error: message }
        }
    }

    const register = async (userData) => {
        try {
            console.log('📝 Attempting registration...')
            setError(null)

            const result = await authService.register(userData)
            console.log('Registration result:', result)

            if (result.success && result.data) {
                console.log('✅ Registration successful')
                return {
                    success: true,
                    message: result.data.message || 'Registration successful',
                    data: result.data
                }
            } else {
                throw new Error(result.error || 'Registration failed')
            }
        } catch (error) {
            console.error('❌ Registration failed:', error)
            const message = error.message || 'Registration failed'
            setError(message)
            return { success: false, error: message }
        }
    }

    const logout = async () => {
        try {
            console.log('🚪 Logging out...')

            // Call logout API
            await authService.logout()

            // Clear user state
            setUser(null)
            setError(null)

            console.log('✅ Logout successful')
        } catch (error) {
            console.error('❌ Logout API call failed:', error)
            // Still clear local data even if API call fails
            setUser(null)
            setError(null)
        }
    }

    const forgotPassword = async (email) => {
        try {
            console.log('🔑 Sending password reset request...')
            setError(null)

            const result = await authService.forgotPassword(email)

            if (result.success) {
                console.log('✅ Password reset email sent')
                return {
                    success: true,
                    message: result.data?.message || 'Password reset email sent'
                }
            } else {
                throw new Error(result.error || 'Password reset failed')
            }
        } catch (error) {
            console.error('❌ Password reset failed:', error)
            const message = error.message || 'Password reset failed'
            setError(message)
            return { success: false, error: message }
        }
    }

    const resetPassword = async (token, newPassword) => {
        try {
            console.log('🔑 Resetting password...')
            setError(null)

            const result = await authService.resetPassword(token, newPassword)

            if (result.success) {
                console.log('✅ Password reset successful')
                return {
                    success: true,
                    message: result.data?.message || 'Password reset successful'
                }
            } else {
                throw new Error(result.error || 'Password reset failed')
            }
        } catch (error) {
            console.error('❌ Password reset failed:', error)
            const message = error.message || 'Password reset failed'
            setError(message)
            return { success: false, error: message }
        }
    }

    const changePassword = async (currentPassword, newPassword) => {
        try {
            console.log('🔑 Changing password...')
            setError(null)

            const result = await authService.changePassword(currentPassword, newPassword)

            if (result.success) {
                console.log('✅ Password changed successfully')
                return {
                    success: true,
                    message: result.data?.message || 'Password changed successfully'
                }
            } else {
                throw new Error(result.error || 'Password change failed')
            }
        } catch (error) {
            console.error('❌ Password change failed:', error)
            const message = error.message || 'Password change failed'
            setError(message)
            return { success: false, error: message }
        }
    }

    const refreshToken = async () => {
        try {
            console.log('🔄 Refreshing token...')
            const result = await authService.refreshToken()

            if (result.success && result.data) {
                localStorage.setItem('token', result.data.accessToken)
                if (result.data.refreshToken) {
                    localStorage.setItem('refreshToken', result.data.refreshToken)
                }
                console.log('✅ Token refreshed')
                return { success: true, data: result.data }
            } else {
                throw new Error(result.error || 'Token refresh failed')
            }
        } catch (error) {
            console.error('❌ Token refresh failed:', error)
            // If refresh fails, logout user
            await logout()
            return { success: false, error: error.message }
        }
    }

    const value = {
        user,
        loading,
        error,
        login,
        register,
        logout,
        forgotPassword,
        resetPassword,
        changePassword,
        refreshToken,
        isAuthenticated: !!user,
        checkAuthStatus
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
