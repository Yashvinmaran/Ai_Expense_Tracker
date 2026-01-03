

import { useState, useEffect } from 'react'
import { LuxuryButton, PremiumLoadingSpinner } from '../components/ui/PremiumComponents'
import BudgetRing from '../components/dashboard/BudgetRing'
import { budgetService } from '../services/budgetService'
import { formatCurrency } from '../utils/cn'
import { PlusCircle, Edit, Trash2, Crown, TrendingUp, Target, Shield, AlertTriangle, RefreshCw, CheckCircle, XCircle } from 'lucide-react'

const Budget = () => {
    const [budgets, setBudgets] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [actionLoading, setActionLoading] = useState({})
    const [budgetComparison, setBudgetComparison] = useState(null)

    useEffect(() => {
        fetchBudgets()
        fetchBudgetComparison()
    }, [])

    const fetchBudgets = async () => {
        try {
            setLoading(true)
            setError(null)
            const data = await budgetService.getBudgets()
            setBudgets(data || [])
        } catch (error) {
            console.error('Error fetching budgets:', error)
            setError('Failed to load budgets. Using demo data.')

            // Fallback to demo data
            setBudgets([
                {
                    id: 1,
                    category: 'Food & Dining',
                    budget: 800,
                    spent: 650,
                    period: 'monthly'
                },
                {
                    id: 2,
                    category: 'Transportation',
                    budget: 400,
                    spent: 420,
                    period: 'monthly'
                },
                {
                    id: 3,
                    category: 'Shopping',
                    budget: 500,
                    spent: 320,
                    period: 'monthly'
                },
                {
                    id: 4,
                    category: 'Entertainment',
                    budget: 300,
                    spent: 180,
                    period: 'monthly'
                }
            ])
        } finally {
            setLoading(false)
        }
    }

    const fetchBudgetComparison = async () => {
        try {
            const data = await budgetService.getBudgetComparison()
            setBudgetComparison(data)
        } catch (error) {
            console.error('Error fetching budget comparison:', error)
        }
    }

    const handleAddBudget = () => {
        alert('Add Budget functionality would be implemented here')
    }

    const handleEditBudget = (budgetId) => {
        alert(`Edit budget ${budgetId} functionality would be implemented here`)
    }


    const handleDeleteBudget = async (budgetId) => {
        if (!window.confirm('Are you sure you want to delete this budget?')) {
            return
        }

        try {
            setActionLoading(prev => ({ ...prev, [budgetId]: 'deleting' }))
            await budgetService.deleteBudget(budgetId)
            setBudgets(prev => prev.filter(budget => budget.id !== budgetId))
        } catch (error) {
            console.error('Error deleting budget:', error)
            alert('Failed to delete budget. Please try again.')
        } finally {
            setActionLoading(prev => {
                const newState = { ...prev }
                delete newState[budgetId]
                return newState
            })
        }
    }

    const handleRefresh = () => {
        fetchBudgets()
        fetchBudgetComparison()
    }

    const getLuxuryProgressStyle = (percentage) => {
        if (percentage > 100) return 'bg-luxury-warning animate-pulse'
        if (percentage > 80) return 'bg-gradient-to-r from-yellow-400 to-orange-400'
        return 'bg-premium-gradient animate-glow'
    }

    const getLuxuryStatusIcon = (percentage) => {
        if (percentage > 100) return <AlertTriangle className="h-4 w-4 text-luxury-warning" />
        if (percentage > 80) return <Target className="h-4 w-4 text-yellow-400" />
        return <Shield className="h-4 w-4 text-luxury-accent" />
    }

    if (loading) {
        return (
            <div className="space-y-6 animate-fade-in-up">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                            <div className="h-6 bg-luxury-glass-border rounded animate-pulse mb-4" />
                            <div className="h-32 bg-luxury-glass-border rounded animate-pulse" />
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    const totalBudget = budgets.reduce((sum, b) => sum + b.budget, 0)
    const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0)
    const totalRemaining = totalBudget - totalSpent
    const overallPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0

    return (
        <div className="space-y-8 animate-fade-in-up">
            {/* Premium Header */}
            <div className="relative overflow-hidden bg-premium-gradient/10 border border-luxury-accent/20 rounded-luxury p-8 backdrop-blur-sm">
                <div className="absolute inset-0 bg-premium-gradient/5" />
                <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-4 mb-6 lg:mb-0">
                        <div className="p-3 bg-premium-gradient rounded-luxury">
                            <Crown className="h-8 w-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-luxury font-bold text-luxury-secondary">
                                Premium Budget Management
                            </h1>
                            <p className="text-luxury-surface/70 mt-1">
                                Curate your luxury lifestyle with precision
                            </p>
                        </div>
                    </div>
                    <LuxuryButton onClick={handleAddBudget} size="lg" shimmer>
                        <PlusCircle className="h-5 w-5 mr-2" />
                        Create Premium Budget
                    </LuxuryButton>
                </div>
            </div>


            {/* Error Banner */}
            {error && (
                <div className="bg-luxury-warning/10 border border-luxury-warning/20 rounded-luxury p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                        <AlertTriangle className="h-5 w-5 text-luxury-warning" />
                        <p className="text-luxury-surface">{error}</p>
                        <LuxuryButton
                            size="sm"
                            variant="ghost"
                            onClick={fetchBudgets}
                            className="ml-auto text-luxury-accent hover:bg-luxury-accent/10"
                        >
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Retry
                        </LuxuryButton>
                    </div>
                </div>
            )}

            {/* Premium Budget Overview */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                <div className="xl:col-span-3 space-y-6">
                    {/* Overall Progress */}
                    <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <TrendingUp className="h-6 w-6 text-luxury-accent" />
                                <h2 className="text-xl font-luxury font-semibold text-luxury-secondary">
                                    Premium Financial Overview
                                </h2>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 bg-luxury-accent/20 rounded-full">
                                {getLuxuryStatusIcon(overallPercentage)}
                                <span className="text-sm font-medium text-luxury-accent">
                                    {overallPercentage.toFixed(1)}% Utilized
                                </span>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {budgets.map((budget, index) => {
                                const percentage = (budget.spent / budget.budget) * 100
                                const isOverBudget = percentage > 100
                                const isNearLimit = percentage > 80 && percentage <= 100

                                return (
                                    <div key={budget.id} className="bg-premium-gradient/5 border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm animate-slide-in-from-left" style={{ animationDelay: `${index * 0.1}s` }}>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                {getLuxuryStatusIcon(percentage)}
                                                <h3 className="font-luxury font-semibold text-luxury-secondary">
                                                    {budget.category}
                                                </h3>
                                            </div>
                                            <div className="flex gap-2">
                                                <LuxuryButton
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleEditBudget(budget.id)}
                                                    className="p-2 text-luxury-accent hover:bg-luxury-accent/10"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </LuxuryButton>

                                                <LuxuryButton
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => handleDeleteBudget(budget.id)}
                                                    className="p-2 text-luxury-warning hover:bg-luxury-warning/10"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </LuxuryButton>
                                            </div>
                                        </div>


                                        <div className="flex items-center justify-between mb-4">
                                            <div className="text-left">
                                                <div className="text-2xl font-luxury font-bold text-luxury-accent">
                                                    {formatCurrency(budget.spent)}
                                                </div>
                                                <div className="text-sm text-luxury-surface/70">Spent</div>
                                            </div>
                                            <div className="text-center px-4">
                                                <div className={`text-lg font-bold ${isOverBudget ? 'text-luxury-warning' :
                                                    isNearLimit ? 'text-yellow-400' : 'text-luxury-accent'
                                                    }`}>
                                                    {percentage.toFixed(1)}%
                                                </div>
                                                <div className="text-xs text-luxury-surface/70">Utilized</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-luxury font-bold text-luxury-secondary">
                                                    {formatCurrency(budget.budget)}
                                                </div>
                                                <div className="text-sm text-luxury-surface/70">Budget</div>
                                            </div>
                                        </div>

                                        <div className="relative">
                                            <div className="w-full bg-luxury-glass-border rounded-full h-4 overflow-hidden">
                                                <div
                                                    className={`h-4 rounded-full transition-all duration-1000 ease-out relative ${getLuxuryProgressStyle(percentage)}`}
                                                    style={{ width: `${Math.min(percentage, 100)}%` }}
                                                >
                                                    <div className="absolute inset-0 bg-white/20 animate-shimmer" />
                                                </div>
                                            </div>
                                            {isOverBudget && (
                                                <div className="absolute right-0 top-0 transform translate-x-full">
                                                    <div className="bg-luxury-warning text-white text-xs px-2 py-1 rounded-luxury font-medium animate-pulse">
                                                        Over by {formatCurrency(budget.spent - budget.budget)}
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        <div className="mt-4 flex items-center justify-between">
                                            <div className="text-sm text-luxury-surface/70">
                                                {isOverBudget ? (
                                                    <span className="text-luxury-warning font-medium">
                                                        Premium overspend detected
                                                    </span>
                                                ) : (
                                                    <span>
                                                        {formatCurrency(budget.budget - budget.spent)} remaining
                                                    </span>
                                                )}
                                            </div>
                                            <div className="text-xs text-luxury-surface/50 capitalize">
                                                {budget.period} allocation
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* Premium Budget Ring & Stats */}
                <div className="space-y-6">
                    {/* Budget Ring Chart */}
                    <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                        <h3 className="text-lg font-luxury font-semibold text-luxury-secondary mb-4 text-center">
                            Premium Overview
                        </h3>
                        <BudgetRing percent={Math.min(overallPercentage, 100)} />
                    </div>

                    {/* Premium Stats */}
                    <div className="space-y-4">
                        <div className="bg-premium-gradient/10 border border-luxury-accent/30 rounded-luxury p-4 backdrop-blur-sm">
                            <div className="flex items-center gap-3">
                                <Crown className="h-5 w-5 text-luxury-accent" />
                                <div>
                                    <div className="text-sm text-luxury-surface/70">Total Budget</div>
                                    <div className="text-xl font-luxury font-bold text-luxury-secondary">
                                        {formatCurrency(totalBudget)}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-premium-gradient/10 border border-luxury-accent/30 rounded-luxury p-4 backdrop-blur-sm">
                            <div className="flex items-center gap-3">
                                <TrendingUp className="h-5 w-5 text-luxury-accent" />
                                <div>
                                    <div className="text-sm text-luxury-surface/70">Total Spent</div>
                                    <div className="text-xl font-luxury font-bold text-luxury-accent">
                                        {formatCurrency(totalSpent)}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-premium-gradient/10 border border-luxury-accent/30 rounded-luxury p-4 backdrop-blur-sm">
                            <div className="flex items-center gap-3">
                                <Shield className="h-5 w-5 text-luxury-success" />
                                <div>
                                    <div className="text-sm text-luxury-surface/70">Remaining</div>
                                    <div className={`text-xl font-luxury font-bold ${totalRemaining >= 0 ? 'text-luxury-success' : 'text-luxury-warning'}`}>
                                        {formatCurrency(totalRemaining)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Budget
