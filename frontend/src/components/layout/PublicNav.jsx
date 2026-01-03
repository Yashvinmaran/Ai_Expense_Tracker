import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Crown } from 'lucide-react'
import { cn } from '../../utils/cn'
import { useAuth } from '../../hooks/useAuth'

const PublicNav = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const location = useLocation()
    const { user } = useAuth()

    const navigation = [
        { name: 'Home', href: '/', current: location.pathname === '/' },
        { name: 'Features', href: '/#features', current: false },
        { name: 'Pricing', href: '/#pricing', current: false },
    ]

    // If user is logged in, show dashboard link
    const authNavigation = user ? [
        { name: 'Dashboard', href: '/dashboard', current: location.pathname === '/dashboard' },
        { name: 'Expenses', href: '/expenses', current: location.pathname === '/expenses' },
    ] : []

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-dark border-b border-luxury-glass-border backdrop-blur-premium">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-x-3 group">
                        <div className="relative">
                            <div className="h-8 w-8 bg-premium-gradient rounded-lg flex items-center justify-center shadow-premium group-hover:scale-110 transition-transform duration-300">
                                <Crown className="h-4 w-4 text-luxury-background animate-glow" />
                            </div>
                            <div className="absolute -top-0.5 -right-0.5 h-3 w-3 bg-luxury-secondary rounded-full animate-pulse">
                                <div className="h-1 w-1 bg-luxury-primary rounded-full m-0.5" />
                            </div>
                        </div>
                        <span className="text-xl font-luxury font-bold text-luxury-secondary">
                            AI ExpenseTracker
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {/* Main Navigation */}
                        <div className="flex space-x-6">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={cn(
                                        'px-3 py-2 text-sm font-medium transition-all duration-300 hover-lift',
                                        item.current
                                            ? 'text-luxury-secondary border-b-2 border-luxury-secondary'
                                            : 'text-luxury-surface/80 hover:text-luxury-secondary'
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>

                        {/* Auth Navigation (if logged in) */}
                        {authNavigation.length > 0 && (
                            <div className="flex space-x-6 border-l border-luxury-glass-border pl-6">
                                {authNavigation.map((item) => (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        className={cn(
                                            'px-3 py-2 text-sm font-medium transition-all duration-300 hover-lift',
                                            item.current
                                                ? 'text-luxury-secondary border-b-2 border-luxury-secondary'
                                                : 'text-luxury-surface/80 hover:text-luxury-secondary'
                                        )}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        )}

                        {/* Auth Buttons */}
                        <div className="flex items-center space-x-4">
                            {user ? (
                                <div className="flex items-center space-x-4">
                                    <Link
                                        to="/profile"
                                        className="text-luxury-surface/80 hover:text-luxury-secondary text-sm font-medium transition-colors duration-300"
                                    >
                                        Profile
                                    </Link>
                                    <Link
                                        to="/dashboard"
                                        className="luxury-button px-4 py-2 text-sm hover-lift"
                                    >
                                        Dashboard
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className="text-luxury-surface/80 hover:text-luxury-secondary text-sm font-medium transition-colors duration-300"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="luxury-button px-4 py-2 text-sm hover-lift"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            type="button"
                            className="p-2 rounded-lg text-luxury-surface/60 hover:text-luxury-secondary hover:bg-luxury-glass transition-all duration-300"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="md:hidden">
                    <div className="px-4 pt-2 pb-3 space-y-1 border-t border-luxury-glass-border glass-dark">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={cn(
                                    'block px-3 py-2 text-base font-medium transition-all duration-300 hover-lift',
                                    item.current
                                        ? 'text-luxury-secondary bg-luxury-glass/50'
                                        : 'text-luxury-surface/80 hover:text-luxury-secondary hover:bg-luxury-glass/30'
                                )}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}

                        {/* Auth Navigation (if logged in) */}
                        {authNavigation.map((item) => (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={cn(
                                    'block px-3 py-2 text-base font-medium transition-all duration-300 hover-lift',
                                    item.current
                                        ? 'text-luxury-secondary bg-luxury-glass/50'
                                        : 'text-luxury-surface/80 hover:text-luxury-secondary hover:bg-luxury-glass/30'
                                )}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}

                        {/* Auth Buttons */}
                        <div className="pt-4 border-t border-luxury-glass-border">
                            {user ? (
                                <div className="space-y-2">
                                    <Link
                                        to="/profile"
                                        className="block px-3 py-2 text-base font-medium text-luxury-surface/80 hover:text-luxury-secondary hover:bg-luxury-glass/30 rounded-lg transition-all duration-300"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Profile
                                    </Link>
                                    <Link
                                        to="/dashboard"
                                        className="block px-3 py-2 text-center luxury-button"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Dashboard
                                    </Link>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <Link
                                        to="/login"
                                        className="block px-3 py-2 text-center text-luxury-surface/80 hover:text-luxury-secondary hover:bg-luxury-glass/30 rounded-lg transition-all duration-300"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="block px-3 py-2 text-center luxury-button"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Get Started
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default PublicNav
