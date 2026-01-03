import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { Menu, Bell, User, LogOut, Settings, Search, Crown } from 'lucide-react'
import { getInitials } from '../../utils/cn'
import { LuxuryButton, LuxuryInput } from '../ui/PremiumComponents'
import { cn } from '../../utils/cn'

const Header = ({ setSidebarOpen }) => {
    const { user, logout } = useAuth()
    const [showUserMenu, setShowUserMenu] = useState(false)
    const [showNotifications, setShowNotifications] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')

    const handleLogout = () => {
        logout()
        setShowUserMenu(false)
    }

    const notifications = [
        { id: 1, title: 'Budget Alert', message: 'You\'ve reached 80% of your monthly budget', time: '5 min ago', type: 'warning' },
        { id: 2, title: 'New AI Tip', message: 'Smart saving opportunity detected', time: '1 hour ago', type: 'info' },
        { id: 3, title: 'Expense Categorized', message: 'AI auto-categorized 3 expenses', time: '2 hours ago', type: 'success' },
    ]

    return (
        <div className="sticky top-0 z-40 glass-dark border-b border-luxury-glass-border backdrop-blur-premium">
            <div className="flex h-20 shrink-0 items-center gap-x-4 px-6 sm:gap-x-6">
                {/* Mobile menu button */}
                <button
                    className="lg:hidden p-2 rounded-luxury text-luxury-surface/60 hover:text-luxury-secondary hover:bg-luxury-glass transition-all duration-300"
                    onClick={() => setSidebarOpen(true)}
                >
                    <Menu className="h-6 w-6" />
                </button>

                {/* Separator */}
                <div className="h-6 w-px bg-luxury-glass-border lg:hidden" />

                {/* Logo for mobile */}
                <Link to="/dashboard" className="flex items-center gap-x-2 lg:hidden group">
                    <div className="h-8 w-8 bg-premium-gradient rounded-lg flex items-center justify-center shadow-premium group-hover:scale-110 transition-transform duration-300">
                        <Crown className="h-4 w-4 text-luxury-background animate-glow" />
                    </div>
                    <span className="text-lg font-luxury font-bold text-luxury-secondary">AI ExpenseTracker</span>
                </Link>

                <div className="flex flex-1 items-center justify-end gap-x-4 lg:gap-x-6">
                    {/* Search Bar */}
                    <div className="hidden md:block relative max-w-md w-full">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-luxury-surface/40" />
                            <input
                                type="text"
                                placeholder="Search expenses, budgets..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 glass-luxury border border-luxury-glass-border rounded-luxury text-luxury-surface placeholder-luxury-surface/40 focus:outline-none focus:ring-2 focus:ring-luxury-secondary/50 transition-all duration-300"
                            />
                        </div>
                    </div>

                    {/* Notifications */}
                    <div className="relative">
                        <button
                            className="p-3 rounded-luxury text-luxury-surface/60 hover:text-luxury-secondary hover:bg-luxury-glass transition-all duration-300 relative"
                            onClick={() => setShowNotifications(!showNotifications)}
                        >
                            <Bell className="h-6 w-6" />
                            <span className="absolute -top-1 -right-1 h-5 w-5 bg-gradient-to-r from-luxury-error to-luxury-warning text-white text-xs rounded-full flex items-center justify-center animate-luxury-pulse">
                                {notifications.length}
                            </span>
                        </button>

                        {/* Notifications dropdown */}
                        {showNotifications && (
                            <div className="absolute right-0 top-full mt-2 w-80 glass-dark border border-luxury-glass-border rounded-luxury shadow-luxury backdrop-blur-premium z-50">
                                <div className="p-4 border-b border-luxury-glass-border">
                                    <h3 className="text-lg font-semibold text-luxury-secondary">Notifications</h3>
                                </div>
                                <div className="max-h-80 overflow-y-auto">
                                    {notifications.map((notification) => (
                                        <div key={notification.id} className="p-4 border-b border-luxury-glass-border/50 hover:bg-luxury-glass/50 transition-colors duration-300">
                                            <div className="flex items-start gap-3">
                                                <div className={cn(
                                                    'w-2 h-2 rounded-full mt-2 flex-shrink-0',
                                                    notification.type === 'warning' && 'bg-luxury-warning',
                                                    notification.type === 'info' && 'bg-luxury-accent',
                                                    notification.type === 'success' && 'bg-luxury-success'
                                                )} />
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-luxury-surface">{notification.title}</p>
                                                    <p className="text-xs text-luxury-surface/70 mt-1">{notification.message}</p>
                                                    <p className="text-xs text-luxury-surface/50 mt-2">{notification.time}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-3">
                                    <LuxuryButton size="sm" variant="ghost" className="w-full">
                                        View All Notifications
                                    </LuxuryButton>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* User menu */}
                    <div className="relative">
                        <button
                            className="flex items-center gap-x-3 p-3 rounded-luxury text-luxury-surface hover:text-luxury-secondary hover:bg-luxury-glass transition-all duration-300"
                            onClick={() => setShowUserMenu(!showUserMenu)}
                        >
                            <div className="relative">
                                <div className="h-10 w-10 bg-premium-gradient rounded-full flex items-center justify-center shadow-premium">
                                    <span className="text-luxury-background text-sm font-bold">
                                        {user ? getInitials(user.name || user.email) : 'U'}
                                    </span>
                                </div>
                                <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-luxury-success rounded-full border-2 border-luxury-background flex items-center justify-center">
                                    <div className="h-1.5 w-1.5 bg-luxury-background rounded-full animate-pulse" />
                                </div>
                            </div>
                            <div className="hidden lg:flex flex-col items-start">
                                <span className="text-sm font-medium text-luxury-surface">
                                    {user?.name || user?.email || 'Guest User'}
                                </span>
                                <span className="text-xs text-luxury-surface/60 flex items-center gap-1">
                                    <Crown className="h-3 w-3" />
                                    Premium Member
                                </span>
                            </div>
                        </button>

                        {/* User dropdown menu */}
                        {showUserMenu && (
                            <div className="absolute right-0 top-full mt-2 w-56 glass-dark border border-luxury-glass-border rounded-luxury shadow-luxury backdrop-blur-premium z-50">
                                <div className="p-4 border-b border-luxury-glass-border">
                                    <div className="flex items-center gap-3">
                                        <div className="h-12 w-12 bg-premium-gradient rounded-full flex items-center justify-center">
                                            <span className="text-luxury-background text-lg font-bold">
                                                {user ? getInitials(user.name || user.email) : 'U'}
                                            </span>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-luxury-surface">
                                                {user?.name || 'Guest User'}
                                            </p>
                                            <p className="text-xs text-luxury-surface/60">
                                                {user?.email || 'guest@example.com'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="py-2">
                                    <Link
                                        to="/profile"
                                        className="flex items-center gap-x-3 px-4 py-3 text-sm text-luxury-surface hover:text-luxury-secondary hover:bg-luxury-glass transition-all duration-300"
                                        onClick={() => setShowUserMenu(false)}
                                    >
                                        <User className="h-4 w-4" />
                                        Profile Settings
                                    </Link>
                                    <Link
                                        to="/settings"
                                        className="flex items-center gap-x-3 px-4 py-3 text-sm text-luxury-surface hover:text-luxury-secondary hover:bg-luxury-glass transition-all duration-300"
                                        onClick={() => setShowUserMenu(false)}
                                    >
                                        <Settings className="h-4 w-4" />
                                        App Settings
                                    </Link>
                                    <div className="border-t border-luxury-glass-border my-2" />
                                    <button
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-x-3 px-4 py-3 text-sm text-luxury-error hover:bg-luxury-error/10 transition-all duration-300"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Sign Out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header
