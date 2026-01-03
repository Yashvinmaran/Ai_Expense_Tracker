import React, { Suspense, useEffect, useState, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LoadingSpinner from './components/ui/LoadingSpinner'
import ErrorBoundary from './components/ui/ErrorBoundary'
import { AuthProvider, useAuthContext } from './context/AuthContext'
import Layout from './components/layout/Layout'

// Lazy load all pages
const HomePage = lazy(() => import('./pages/HomePage'))
const LoginPage = lazy(() => import('./pages/Login'))
const RegisterPage = lazy(() => import('./pages/Register'))
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPassword'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const ExpensesPage = lazy(() => import('./pages/ExpensesPage'))
const AddExpensePage = lazy(() => import('./pages/AddExpense'))
const BudgetPage = lazy(() => import('./pages/BudgetPage'))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'))
const AiTipsPage = lazy(() => import('./pages/AiTips'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const ApiManagementPage = lazy(() => import('./pages/ApiManagementPage'))


// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuthContext()

    if (loading) {
        return <LoadingFallback />
    }

    return user ? children : <Navigate to="/login" replace />
}

// Public Route Component (redirects to dashboard if authenticated)
const PublicRoute = ({ children }) => {
    const { user, loading } = useAuthContext()

    if (loading) {
        return <LoadingFallback />
    }

    return user ? <Navigate to="/dashboard" replace /> : children
}


const LoadingFallback = () => (
    <div className="min-h-screen bg-luxury-background flex items-center justify-center">
        <div className="text-center">
            <LoadingSpinner size="large" />
            <p className="text-luxury-secondary mt-4 animate-pulse">Loading AI Expense Tracker...</p>
        </div>
    </div>
)


function App() {
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const initTimer = setTimeout(() => {
            setIsLoading(false)
        }, 1500)

        return () => clearTimeout(initTimer)
    }, [])

    if (isLoading) {
        return <LoadingFallback />
    }

    return (
        <ErrorBoundary>
            <AuthProvider>
                <Suspense fallback={<LoadingFallback />}>
                    <Routes>

                        <Route path="/" element={
                            <PublicRoute>
                                <HomePage />
                            </PublicRoute>
                        } />

                        <Route path="/login" element={
                            <PublicRoute>
                                <LoginPage />
                            </PublicRoute>
                        } />

                        <Route path="/register" element={
                            <PublicRoute>
                                <RegisterPage />
                            </PublicRoute>
                        } />

                        <Route path="/forgot-password" element={
                            <PublicRoute>
                                <ForgotPasswordPage />
                            </PublicRoute>
                        } />

                        <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <Layout>
                                    <DashboardPage />
                                </Layout>
                            </ProtectedRoute>
                        } />

                        <Route path="/expenses" element={
                            <ProtectedRoute>
                                <Layout>
                                    <ExpensesPage />
                                </Layout>
                            </ProtectedRoute>
                        } />

                        <Route path="/add-expense" element={
                            <ProtectedRoute>
                                <Layout>
                                    <AddExpensePage />
                                </Layout>
                            </ProtectedRoute>
                        } />

                        <Route path="/budget" element={
                            <ProtectedRoute>
                                <Layout>
                                    <BudgetPage />
                                </Layout>
                            </ProtectedRoute>
                        } />

                        <Route path="/analytics" element={
                            <ProtectedRoute>
                                <Layout>
                                    <AnalyticsPage />
                                </Layout>
                            </ProtectedRoute>
                        } />

                        <Route path="/ai-tips" element={
                            <ProtectedRoute>
                                <Layout>
                                    <AiTipsPage />
                                </Layout>
                            </ProtectedRoute>
                        } />

                        <Route path="/profile" element={
                            <ProtectedRoute>
                                <Layout>
                                    <ProfilePage />
                                </Layout>
                            </ProtectedRoute>
                        } />

                        <Route path="/api-management" element={
                            <ProtectedRoute>
                                <Layout>
                                    <ApiManagementPage />
                                </Layout>
                            </ProtectedRoute>
                        } />

                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Suspense>
            </AuthProvider>
        </ErrorBoundary>
    )
}

export default App
