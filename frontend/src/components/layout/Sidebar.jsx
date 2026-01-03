import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import {
    LayoutDashboard,
    Receipt,
    PlusCircle,
    PiggyBank,
    TrendingUp,
    Bot,
    X,
    BarChart3,
    Wallet,
    Sparkles,
    Crown,
    Server,
    Code
} from 'lucide-react'
import { cn } from '../../utils/cn'
import { LuxuryButton } from '../ui/PremiumComponents'

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, color: 'text-luxury-secondary' },
    { name: 'Expenses', href: '/expenses', icon: Receipt, color: 'text-blue-300' },
    { name: 'Add Expense', href: '/add-expense', icon: PlusCircle, color: 'text-green-300' },
    { name: 'Budget', href: '/budget', icon: PiggyBank, color: 'text-yellow-300' },
    { name: 'Analytics', href: '/analytics', icon: TrendingUp, color: 'text-purple-300' },
    { name: 'AI Tips', href: '/ai-tips', icon: Bot, color: 'text-pink-300' },
    { name: 'API Management', href: '/api-management', icon: Server, color: 'text-luxury-accent' },
]

const Sidebar = ({ open, setOpen }) => {
    const location = useLocation()

    return (
        <>
            {/* Mobile sidebar overlay */}
            {open && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden" onClick={() => setOpen(false)} />
            )}

            {/* Luxury Sidebar */}
            <div className={cn(
                'fixed inset-y-0 left-0 z-50 w-72 glass-dark border-r border-luxury-glass-border transform transition-all duration-500 ease-out',
                'lg:translate-x-0 lg:static lg:inset-0',
                'shadow-luxury backdrop-blur-premium',
                open ? 'translate-x-0' : '-translate-x-full'
            )}>
                <div className="flex h-full flex-col">
                    <div className="flex h-20 items-center justify-between px-6 border-b border-luxury-glass-border">
                        <Link to="/dashboard" className="flex items-center gap-x-3 group">
                            <div className="relative">
                                <div className="h-10 w-10 bg-premium-gradient rounded-luxury flex items-center justify-center shadow-premium group-hover:scale-110 transition-transform duration-300">
                                    <Crown className="h-6 w-6 text-luxury-background animate-glow" />
                                </div>
                                <div className="absolute -top-1 -right-1 h-4 w-4 bg-luxury-secondary rounded-full animate-pulse">
                                    <Sparkles className="h-2 w-2 text-luxury-primary m-0.5" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-luxury font-bold text-luxury-secondary tracking-wide">
                                    AI ExpenseTracker
                                </span>
                                <span className="text-xs text-luxury-surface/70 font-medium">
                                    {/* Luxury Edition */}
                                </span>
                            </div>
                        </Link>

                        <button
                            className="lg:hidden p-2 rounded-luxury text-luxury-surface/60 hover:text-luxury-secondary hover:bg-luxury-glass transition-all duration-300"
                            onClick={() => setOpen(false)}
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    <nav className="flex-1 px-4 py-8 space-y-3">
                        {navigation.map((item, index) => {
                            const isActive = location.pathname === item.href
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={cn(
                                        'group flex items-center gap-x-4 px-4 py-3 text-sm font-medium rounded-luxury transition-all duration-300 hover-lift',
                                        'border border-transparent',
                                        isActive
                                            ? 'glass-luxury border-luxury-secondary/30 text-luxury-secondary shadow-premium'
                                            : 'text-luxury-surface/80 hover:text-luxury-secondary hover:glass-luxury hover:border-luxury-glass-border'
                                    )}
                                    onClick={() => setOpen(false)}
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className={cn(
                                        'p-2 rounded-lg transition-all duration-300',
                                        isActive ? 'bg-luxury-secondary/20' : 'bg-luxury-glass group-hover:bg-luxury-secondary/10'
                                    )}>
                                        <item.icon className={cn(
                                            'h-5 w-5 transition-all duration-300',
                                            isActive ? 'text-luxury-secondary' : item.color
                                        )} />
                                    </div>
                                    <span className="font-medium">{item.name}</span>
                                    {isActive && (
                                        <div className="ml-auto h-2 w-2 bg-luxury-secondary rounded-full animate-pulse" />
                                    )}
                                </Link>
                            )
                        })}
                    </nav>

                    <div className="p-6 border-t border-luxury-glass-border">
                        <div className="glass-luxury rounded-premium p-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-luxury-secondary/20 rounded-full blur-2xl" />
                            <div className="absolute bottom-0 left-0 w-16 h-16 bg-luxury-accent/20 rounded-full blur-xl" />

                            <div className="relative z-10">
                                <div className="flex items-center gap-x-3 mb-3">
                                    <div className="p-2 bg-luxury-secondary/20 rounded-lg">
                                        <BarChart3 className="h-5 w-5 text-luxury-secondary" />
                                    </div>
                                    <div>
                                        <span className="text-sm font-semibold text-luxury-secondary">Premium Features</span>
                                        <div className="flex items-center gap-1">
                                            <Crown className="h-3 w-3 text-luxury-secondary" />
                                            <span className="text-xs text-luxury-surface/60">Pro</span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-xs text-luxury-surface/70 mb-4 leading-relaxed">
                                    Unlock advanced analytics, AI insights, and exclusive features
                                </p>
                                <LuxuryButton
                                    size="sm"
                                    className="w-full shimmer"
                                    variant="secondary"
                                >
                                    <Sparkles className="h-4 w-4 mr-2" />
                                    Upgrade Now
                                </LuxuryButton>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Sidebar
