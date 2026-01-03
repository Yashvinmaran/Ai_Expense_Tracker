
import { useState, useEffect } from 'react'
import { LuxuryCard, LuxuryButton, PremiumLoadingSpinner } from '../components/ui/PremiumComponents'
import ExpenseTable from '../components/expenses/ExpenseTable'
import ExpenseFilters from '../components/expenses/ExpenseFilters'
import Pagination from '../components/expenses/Pagination'
import { expenseService } from '../services/expenseService'
import { useRealtimeExpenses } from '../hooks/useRealtimeExpenses'
import { Link } from 'react-router-dom'
import { PlusCircle, Download, Filter, TrendingUp, FileSpreadsheet, Sparkles, Crown, Wifi, WifiOff, RefreshCw } from 'lucide-react'


const Expenses = () => {
    // Use real-time expenses hook with 30-second polling
    const {
        expenses: realtimeExpenses,
        loading,
        error,
        lastUpdate,
        isConnected,
        refresh,
        deleteExpense
    } = useRealtimeExpenses(30000)

    const [filters, setFilters] = useState({
        search: '',
        category: '',
        dateRange: '',
        sortBy: 'date',
        sortOrder: 'desc'
    })
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        itemsPerPage: 10
    })
    const [filteredExpenses, setFilteredExpenses] = useState([])

    // Apply filters to real-time expenses
    useEffect(() => {
        let filtered = [...realtimeExpenses]

        // Apply search filter
        if (filters.search) {
            filtered = filtered.filter(expense =>
                expense.description?.toLowerCase().includes(filters.search.toLowerCase()) ||
                expense.category?.toLowerCase().includes(filters.search.toLowerCase())
            )
        }

        // Apply category filter
        if (filters.category) {
            filtered = filtered.filter(expense =>
                expense.category === filters.category
            )
        }

        // Apply date range filter
        if (filters.dateRange) {
            const now = new Date()
            const expenseDate = new Date(expense.date)

            switch (filters.dateRange) {
                case 'today':
                    filtered = filtered.filter(expense =>
                        new Date(expense.date).toDateString() === now.toDateString()
                    )
                    break
                case 'week':
                    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
                    filtered = filtered.filter(expense => new Date(expense.date) >= weekAgo)
                    break
                case 'month':
                    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
                    filtered = filtered.filter(expense => new Date(expense.date) >= monthAgo)
                    break
            }
        }

        // Apply sorting
        filtered.sort((a, b) => {
            const aValue = a[filters.sortBy]
            const bValue = b[filters.sortBy]

            if (filters.sortOrder === 'asc') {
                return aValue > bValue ? 1 : -1
            } else {
                return aValue < bValue ? 1 : -1
            }
        })

        setFilteredExpenses(filtered)
        setPagination(prev => ({
            ...prev,
            totalItems: filtered.length,
            totalPages: Math.ceil(filtered.length / prev.itemsPerPage)
        }))
    }, [realtimeExpenses, filters])


    // Get paginated expenses for current page
    const currentPageExpenses = filteredExpenses.slice(
        (pagination.currentPage - 1) * pagination.itemsPerPage,
        pagination.currentPage * pagination.itemsPerPage
    )

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters)
        setPagination(prev => ({ ...prev, currentPage: 1 }))
    }

    const handlePageChange = (page) => {
        setPagination(prev => ({ ...prev, currentPage: page }))
    }


    const handleExport = async () => {
        try {
            const response = await expenseService.exportCsv(filters)
            const blob = new Blob([response.data], { type: 'text/csv' })
            const url = window.URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = 'expenses.csv'
            a.click()
            window.URL.revokeObjectURL(url)
        } catch (error) {
            console.error('Export failed:', error)
            alert('Export functionality will be available soon!')
        }
    }

    const handleDeleteExpense = async (expenseId) => {
        if (window.confirm('Are you sure you want to delete this expense?')) {
            try {
                await deleteExpense(expenseId)
            } catch (error) {
                console.error('Error deleting expense:', error)
                alert('Failed to delete expense. Please try again.')
            }
        }
    }

    const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)
    const averageAmount = filteredExpenses.length > 0 ? totalAmount / filteredExpenses.length : 0

    return (
        <div className="space-y-8">
            {/* Premium Header */}
            <div className="animate-fade-in-down">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-premium-gradient rounded-luxury shadow-premium">
                        <FileSpreadsheet className="h-8 w-8 text-luxury-background animate-glow" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-luxury font-bold text-luxury-secondary">
                            Expense Management
                        </h1>
                        <p className="text-luxury-surface/70 text-lg">
                            Track and manage your luxury lifestyle expenses
                        </p>
                    </div>
                </div>


                {/* Real-time Status & Quick Stats */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
                    {/* Real-time Status */}
                    <LuxuryCard className="lg:col-span-1 p-4">
                        <div className="flex items-center gap-3">
                            {isConnected ? (
                                <Wifi className="h-5 w-5 text-luxury-success animate-pulse" />
                            ) : (
                                <WifiOff className="h-5 w-5 text-luxury-warning" />
                            )}
                            <div>
                                <div className={`text-sm font-medium ${isConnected ? 'text-luxury-success' : 'text-luxury-warning'}`}>
                                    {isConnected ? 'Live Updates' : 'Offline Mode'}
                                </div>
                                {lastUpdate && (
                                    <div className="text-xs text-luxury-surface/50">
                                        Updated {lastUpdate.toLocaleTimeString()}
                                    </div>
                                )}
                            </div>
                        </div>
                    </LuxuryCard>

                    {/* Quick Stats */}
                    <LuxuryCard className="lg:col-span-1 p-4">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-luxury-secondary">
                                {filteredExpenses.length}
                            </div>
                            <div className="text-sm text-luxury-surface/70">Total Expenses</div>
                        </div>
                    </LuxuryCard>
                    <LuxuryCard className="lg:col-span-1 p-4">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-luxury-accent">
                                ${totalAmount.toFixed(2)}
                            </div>
                            <div className="text-sm text-luxury-surface/70">Total Amount</div>
                        </div>
                    </LuxuryCard>
                    <LuxuryCard className="lg:col-span-1 p-4">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-luxury-success">
                                ${averageAmount.toFixed(2)}
                            </div>
                            <div className="text-sm text-luxury-surface/70">Average Amount</div>
                        </div>
                    </LuxuryCard>
                </div>


                {/* Quick Actions */}
                <div className="flex flex-wrap gap-3">
                    <Link to="/add-expense">
                        <LuxuryButton variant="secondary" size="sm" shimmer>
                            <Sparkles className="h-4 w-4 mr-2" />
                            Add Expense
                        </LuxuryButton>
                    </Link>
                    <LuxuryButton
                        variant="outline"
                        size="sm"
                        onClick={refresh}
                        disabled={loading}
                        className={loading ? 'opacity-75' : ''}
                    >
                        <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        {loading ? 'Refreshing...' : 'Refresh'}
                    </LuxuryButton>
                    <LuxuryButton variant="outline" size="sm" onClick={handleExport}>
                        <Download className="h-4 w-4 mr-2" />
                        Export CSV
                    </LuxuryButton>
                    <Link to="/analytics">
                        <LuxuryButton variant="ghost" size="sm">
                            <TrendingUp className="h-4 w-4 mr-2" />
                            View Analytics
                        </LuxuryButton>
                    </Link>
                </div>
            </div>

            {/* Premium Filters */}
            <LuxuryCard className="p-0 overflow-hidden">
                <div className="p-6 border-b border-luxury-glass-border">
                    <h2 className="text-xl font-semibold text-luxury-secondary flex items-center gap-2">
                        <Filter className="h-5 w-5" />
                        Advanced Filters
                    </h2>
                </div>
                <div className="p-6">
                    <ExpenseFilters
                        filters={filters}
                        onFiltersChange={handleFilterChange}
                    />
                </div>
            </LuxuryCard>

            {/* Expenses Table */}
            <LuxuryCard className="p-0 overflow-hidden">
                <div className="p-6 border-b border-luxury-glass-border">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold text-luxury-secondary flex items-center gap-2">
                            <Crown className="h-5 w-5" />
                            All Expenses
                        </h2>
                        <div className="text-sm text-luxury-surface/70">
                            {pagination.totalItems} total expenses
                        </div>
                    </div>
                </div>

                <div className="p-6">
                    {loading ? (
                        <div className="flex justify-center items-center py-16">
                            <PremiumLoadingSpinner size="lg" />
                            <span className="ml-4 text-luxury-surface/70">Loading luxury expenses...</span>
                        </div>
                    ) : (
                        <>

                            <ExpenseTable
                                expenses={currentPageExpenses}
                                onExpenseUpdate={refresh}
                                onExpenseDelete={handleDeleteExpense}
                            />

                            {/* Premium Pagination */}
                            {pagination.totalPages > 1 && (
                                <div className="mt-8 flex justify-center">
                                    <Pagination
                                        currentPage={pagination.currentPage}
                                        totalPages={pagination.totalPages}
                                        onPageChange={handlePageChange}
                                    />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </LuxuryCard>

            {/* Error Banner */}
            {error && (
                <LuxuryCard className="border-luxury-warning bg-luxury-warning/10">
                    <div className="p-4 flex items-center gap-3">
                        <div className="h-2 w-2 bg-luxury-warning rounded-full animate-pulse" />
                        <p className="text-luxury-surface">{error}</p>
                    </div>
                </LuxuryCard>
            )}
        </div>
    )
}

export default Expenses
