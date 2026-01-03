// ========================================
// Enhanced Expenses Page - CRUD Operations with Advanced Features
// ========================================

import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { expenseService } from '../services/expenseService'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { formatCurrency } from '../utils/cn'
import { Link } from 'react-router-dom'
import {
    Plus,
    Edit,
    Trash2,
    Search,
    Filter,
    DollarSign,
    TrendingUp,
    Calendar,
    Tag,
    Download,
    Upload,
    Copy,
    CheckSquare,
    Square,
    Layers,
    Settings,
    FileText,
    Zap
} from 'lucide-react'
import {
    ExpenseTemplates,
    BulkOperations,
    AdvancedFilters,
    ImportExport
} from '../components/expenses/EnhancedExpenseComponents.jsx'

const ExpensesPage = () => {
    const { user } = useAuth()
    const [loading, setLoading] = useState(true)
    const [expenses, setExpenses] = useState([])
    const [categories, setCategories] = useState([])
    const [filters, setFilters] = useState({
        categoryId: '',
        fromDate: '',
        toDate: '',
        minAmount: '',
        maxAmount: '',
        tags: ''
    })
    const [pagination, setPagination] = useState({
        page: 0,
        size: 10,
        totalElements: 0,
        totalPages: 0
    })
    const [summary, setSummary] = useState({
        totalAmount: 0,
        averageAmount: 0,
        transactionCount: 0
    })
    const [error, setError] = useState(null)
    const [actionLoading, setActionLoading] = useState({})

    // Enhanced features state
    const [selectedExpenses, setSelectedExpenses] = useState([])
    const [viewMode, setViewMode] = useState('list') // 'list' or 'grid'
    const [showTemplates, setShowTemplates] = useState(false)
    const [showBulkOperations, setShowBulkOperations] = useState(false)
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)
    const [showImportExport, setShowImportExport] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [sortBy, setSortBy] = useState('expenseDate')
    const [sortOrder, setSortOrder] = useState('DESC')
    const [recurringExpenses, setRecurringExpenses] = useState([])

    useEffect(() => {
        if (user) {
            fetchCategories()
            fetchExpenses()
        }
    }, [user, filters, pagination.page])

    const fetchCategories = async () => {
        try {
            const response = await expenseService.getCategories()
            if (response.success) {
                setCategories(response.data || [])
            }
        } catch (error) {
            console.error('Failed to fetch categories:', error)
        }
    }

    const fetchExpenses = async () => {
        try {
            setLoading(true)
            setError(null)

            const response = await expenseService.getExpenses(
                filters,
                pagination.page,
                pagination.size,
                'expenseDate',
                'DESC'
            )

            if (response.success) {
                const expenseData = response.data || {}
                setExpenses(expenseData.content || [])
                setPagination(prev => ({
                    ...prev,
                    totalElements: expenseData.totalElements || 0,
                    totalPages: expenseData.totalPages || 0
                }))

                // Calculate summary statistics
                const content = expenseData.content || []
                const totalAmount = content.reduce((sum, exp) => sum + (exp.amount || 0), 0)
                const transactionCount = content.length
                const averageAmount = transactionCount > 0 ? totalAmount / transactionCount : 0

                setSummary({
                    totalAmount,
                    averageAmount,
                    transactionCount
                })
            } else {
                throw new Error(response.error || 'Failed to fetch expenses')
            }
        } catch (error) {
            console.error('Failed to fetch expenses:', error)
            setError(`Failed to load expenses: ${error.message || 'Please check your connection and try again.'}`)
            setExpenses([])
            setSummary({
                totalAmount: 0,
                averageAmount: 0,
                transactionCount: 0
            })
        } finally {
            setLoading(false)
        }
    }

    const handleDeleteExpense = async (expenseId) => {
        if (!window.confirm('Are you sure you want to delete this expense?')) {
            return
        }

        try {
            setActionLoading(prev => ({ ...prev, [expenseId]: true }))

            const response = await expenseService.deleteExpense(expenseId)

            if (response.success) {
                // Remove from local state
                setExpenses(prev => prev.filter(exp => exp.id !== expenseId))
                // Refresh data
                fetchExpenses()
            } else {
                throw new Error(response.error || 'Failed to delete expense')
            }
        } catch (error) {
            console.error('Failed to delete expense:', error)
            setError('Failed to delete expense. Please try again.')
        } finally {
            setActionLoading(prev => ({ ...prev, [expenseId]: false }))
        }
    }

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }))
        setPagination(prev => ({ ...prev, page: 0 })) // Reset to first page
    }

    // Enhanced functionality handlers
    const handleSelectExpense = (expenseId) => {
        setSelectedExpenses(prev =>
            prev.includes(expenseId)
                ? prev.filter(id => id !== expenseId)
                : [...prev, expenseId]
        )
    }

    const handleSelectAll = () => {
        if (selectedExpenses.length === expenses.length) {
            setSelectedExpenses([])
        } else {
            setSelectedExpenses(expenses.map(exp => exp.id))
        }
    }

    const handleTemplateSelect = (template) => {
        // Navigate to add expense page with template data
        window.location.href = `/add-expense?template=${template.id}`
    }

    const handleBulkDelete = async (expenseIds) => {
        try {
            const response = await expenseService.bulkDelete(expenseIds)
            if (response.success) {
                setExpenses(prev => prev.filter(exp => !expenseIds.includes(exp.id)))
                setSelectedExpenses([])
                fetchExpenses() // Refresh data
            } else {
                throw new Error(response.error)
            }
        } catch (error) {
            console.error('Bulk delete failed:', error)
            setError('Failed to delete expenses')
        }
    }

    const handleBulkEdit = (expenses) => {
        // Open bulk edit modal
        console.log('Bulk edit:', expenses)
    }

    const handleBulkCategorize = (expenses) => {
        // Open bulk categorize modal
        console.log('Bulk categorize:', expenses)
    }

    const handleAdvancedFilters = (newFilters) => {
        setFilters(newFilters)
        setPagination(prev => ({ ...prev, page: 0 }))
        setShowAdvancedFilters(false)
        fetchExpenses()
    }

    const handleExport = async (format) => {
        try {
            const response = await expenseService.exportCsv(filters)
            if (response.success) {
                // Create and download file
                const blob = new Blob([response.data], { type: 'text/csv' })
                const url = URL.createObjectURL(blob)
                const link = document.createElement('a')
                link.href = url
                link.download = `expenses-${new Date().toISOString().split('T')[0]}.${format}`
                link.click()
                URL.revokeObjectURL(url)
            }
        } catch (error) {
            console.error('Export failed:', error)
            setError('Failed to export expenses')
        }
    }

    const handleImport = async (formData) => {
        try {
            // Simulate import process
            console.log('Importing expenses:', formData)
            alert('Import functionality will be implemented with backend')
        } catch (error) {
            console.error('Import failed:', error)
            setError('Failed to import expenses')
        }
    }

    const handleSearch = (term) => {
        setSearchTerm(term)
        setPagination(prev => ({ ...prev, page: 0 }))
        // Implement search logic
    }

    const handleSort = (field) => {
        if (sortBy === field) {
            setSortOrder(prev => prev === 'ASC' ? 'DESC' : 'ASC')
        } else {
            setSortBy(field)
            setSortOrder('ASC')
        }
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const getCategoryColor = (categoryName) => {
        const colors = {
            'Food & Dining': 'bg-luxury-primary/20 text-luxury-primary',
            'Transportation': 'bg-luxury-accent/20 text-luxury-accent',
            'Shopping': 'bg-luxury-warning/20 text-luxury-warning',
            'Entertainment': 'bg-luxury-success/20 text-luxury-success',
            'Bills & Utilities': 'bg-luxury-error/20 text-luxury-error',
            'Healthcare': 'bg-purple-500/20 text-purple-400',
            'Travel': 'bg-blue-500/20 text-blue-400',
            'Other': 'bg-gray-500/20 text-gray-400'
        }
        return colors[categoryName] || 'bg-luxury-surface/20 text-luxury-surface'
    }

    const getCategoryIcon = (categoryName) => {
        const icons = {
            'Food & Dining': '🍽️',
            'Transportation': '🚗',
            'Shopping': '🛍️',
            'Entertainment': '🎬',
            'Bills & Utilities': '⚡',
            'Healthcare': '🏥',
            'Travel': '✈️',
            'Other': '📝'
        }
        return icons[categoryName] || '💰'
    }

    if (loading && expenses.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-96">
                <div className="text-center">
                    <LoadingSpinner size="large" />
                    <p className="text-luxury-secondary mt-4 animate-pulse">Loading your expenses...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Enhanced Header */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-4xl font-bold text-luxury-secondary mb-4">Expenses</h1>
                        <p className="text-luxury-surface/70">Manage and track your expenses with advanced features</p>
                    </div>
                    <div className="flex gap-3">
                        <Link to="/add-expense">
                            <button className="luxury-button">
                                <Plus className="w-5 h-5 mr-2" />
                                Add Expense
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Enhanced Controls */}
                <div className="flex flex-col lg:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-luxury-surface/40" />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => handleSearch(e.target.value)}
                                placeholder="Search expenses..."
                                className="w-full pl-10 pr-3 py-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => setShowTemplates(!showTemplates)}
                            className="luxury-button"
                            title="Quick Templates"
                        >
                            <Zap className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                            className="luxury-button"
                            title="Advanced Filters"
                        >
                            <Filter className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setShowImportExport(!showImportExport)}
                            className="luxury-button"
                            title="Import/Export"
                        >
                            <Upload className="w-4 h-4" />
                        </button>
                        {selectedExpenses.length > 0 && (
                            <button
                                onClick={() => setShowBulkOperations(!showBulkOperations)}
                                className="luxury-button border-luxury-warning text-luxury-warning"
                                title="Bulk Operations"
                            >
                                <Layers className="w-4 h-4" />
                                <span className="ml-1">({selectedExpenses.length})</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Error Banner */}
            {error && (
                <div className="luxury-card border-luxury-warning bg-luxury-warning/10">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-luxury-warning rounded-full animate-pulse" />
                        <p className="text-luxury-surface">{error}</p>
                    </div>
                </div>
            )}

            {/* Enhanced Components */}
            {showTemplates && (
                <ExpenseTemplates
                    onSelectTemplate={handleTemplateSelect}
                    onClose={() => setShowTemplates(false)}
                />
            )}

            {showAdvancedFilters && (
                <AdvancedFilters
                    filters={filters}
                    onFiltersChange={setFilters}
                    onApply={() => handleAdvancedFilters(filters)}
                    onSaveFilter={(filter) => console.log('Save filter:', filter)}
                    onClear={() => {
                        setFilters({
                            categoryId: '',
                            fromDate: '',
                            toDate: '',
                            minAmount: '',
                            maxAmount: '',
                            tags: ''
                        })
                        setShowAdvancedFilters(false)
                        fetchExpenses()
                    }}
                />
            )}

            {showImportExport && (
                <ImportExport
                    onImport={handleImport}
                    onExport={handleExport}
                    onClose={() => setShowImportExport(false)}
                />
            )}

            {showBulkOperations && (
                <BulkOperations
                    selectedExpenses={expenses.filter(exp => selectedExpenses.includes(exp.id))}
                    onBulkDelete={handleBulkDelete}
                    onBulkEdit={handleBulkEdit}
                    onBulkCategorize={handleBulkCategorize}
                    onClose={() => setShowBulkOperations(false)}
                />
            )}

            {/* Filters */}
            <div className="luxury-card">
                <div className="flex items-center gap-2 mb-4">
                    <Filter className="w-5 h-5 text-luxury-secondary" />
                    <h3 className="text-lg font-semibold text-luxury-secondary">Filters</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">Category</label>
                        <select
                            value={filters.categoryId}
                            onChange={(e) => handleFilterChange('categoryId', e.target.value)}
                            className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                        >
                            <option value="">All Categories</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">From Date</label>
                        <input
                            type="date"
                            value={filters.fromDate}
                            onChange={(e) => handleFilterChange('fromDate', e.target.value)}
                            className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">To Date</label>
                        <input
                            type="date"
                            value={filters.toDate}
                            onChange={(e) => handleFilterChange('toDate', e.target.value)}
                            className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">Min Amount</label>
                        <input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={filters.minAmount}
                            onChange={(e) => handleFilterChange('minAmount', e.target.value)}
                            className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-luxury-surface mb-2">Max Amount</label>
                        <input
                            type="number"
                            step="0.01"
                            placeholder="1000.00"
                            value={filters.maxAmount}
                            onChange={(e) => handleFilterChange('maxAmount', e.target.value)}
                            className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                        />
                    </div>
                </div>
            </div>

            {/* Expenses List */}
            <div className="luxury-card">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <h3 className="text-xl font-semibold text-luxury-secondary">
                            Recent Expenses ({pagination.totalElements})
                        </h3>
                        {selectedExpenses.length > 0 && (
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-luxury-surface/60">
                                    {selectedExpenses.length} selected
                                </span>
                                <button
                                    onClick={handleSelectAll}
                                    className="text-sm text-luxury-secondary hover:text-luxury-accent transition-colors"
                                >
                                    {selectedExpenses.length === expenses.length ? 'Deselect All' : 'Select All'}
                                </button>
                            </div>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
                            className="text-sm text-luxury-secondary hover:text-luxury-accent transition-colors"
                            title="Toggle View"
                        >
                            {viewMode === 'list' ? 'Grid View' : 'List View'}
                        </button>
                        <button
                            onClick={fetchExpenses}
                            className="text-sm text-luxury-secondary hover:text-luxury-accent transition-colors"
                            disabled={loading}
                        >
                            {loading ? 'Loading...' : 'Refresh'}
                        </button>
                    </div>
                </div>

                {expenses.length > 0 ? (
                    <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4' : 'space-y-4'}>
                        {expenses.map((expense) => (
                            <div
                                key={expense.id}
                                className={`glass-dark rounded-lg transition-all duration-300 hover:bg-luxury-glass/50 ${selectedExpenses.includes(expense.id) ? 'ring-2 ring-luxury-secondary' : ''
                                    }`}
                            >
                                <div className="flex items-start justify-between p-4">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => handleSelectExpense(expense.id)}
                                            className="text-luxury-surface/60 hover:text-luxury-secondary transition-colors"
                                        >
                                            {selectedExpenses.includes(expense.id) ? (
                                                <CheckSquare className="w-5 h-5" />
                                            ) : (
                                                <Square className="w-5 h-5" />
                                            )}
                                        </button>
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getCategoryColor(expense.category?.name)}`}>
                                            <span className="text-lg">
                                                {getCategoryIcon(expense.category?.name)}
                                            </span>
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-luxury-surface">{expense.title}</h4>
                                            <div className="flex items-center gap-2 text-sm text-luxury-surface/60">
                                                <Tag className="w-3 h-3" />
                                                <span>{expense.category?.name || 'Uncategorized'}</span>
                                                <Calendar className="w-3 h-3 ml-2" />
                                                <span>{formatDate(expense.expenseDate)}</span>
                                            </div>
                                            {expense.note && (
                                                <p className="text-sm text-luxury-surface/40 mt-1">{expense.note}</p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <p className="text-lg font-semibold text-luxury-surface">
                                                -{formatCurrency(expense.amount)}
                                            </p>
                                        </div>
                                        <div className="flex space-x-2">
                                            <button
                                                className="text-luxury-secondary hover:text-luxury-primary transition-colors"
                                                title="Edit"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteExpense(expense.id)}
                                                disabled={actionLoading[expense.id]}
                                                className="text-luxury-surface/60 hover:text-red-400 transition-colors disabled:opacity-50"
                                                title="Delete"
                                            >
                                                {actionLoading[expense.id] ? (
                                                    <LoadingSpinner size="small" />
                                                ) : (
                                                    <Trash2 className="w-4 h-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <DollarSign className="w-12 h-12 text-luxury-surface/30 mx-auto mb-4" />
                        <p className="text-luxury-surface/60">No expenses found</p>
                        <p className="text-sm text-luxury-surface/40">Start tracking your expenses to see them here</p>
                        <Link to="/add-expense">
                            <button className="luxury-button mt-4">
                                <Plus className="w-4 h-4 mr-2" />
                                Add Your First Expense
                            </button>
                        </Link>
                    </div>
                )}

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-luxury-glass-border">
                        <div className="text-sm text-luxury-surface/60">
                            Showing {pagination.page * pagination.size + 1} to {Math.min((pagination.page + 1) * pagination.size, pagination.totalElements)} of {pagination.totalElements} results
                        </div>
                        <div className="flex space-x-2">
                            <button
                                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                                disabled={pagination.page === 0}
                                className="px-3 py-1 text-sm border border-luxury-glass-border rounded text-luxury-surface disabled:opacity-50 hover:bg-luxury-glass"
                            >
                                Previous
                            </button>
                            <button
                                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                                disabled={pagination.page >= pagination.totalPages - 1}
                                className="px-3 py-1 text-sm border border-luxury-glass-border rounded text-luxury-surface disabled:opacity-50 hover:bg-luxury-glass"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="luxury-card text-center">
                    <div className="flex items-center justify-center mb-2">
                        <DollarSign className="w-6 h-6 text-luxury-primary mr-2" />
                        <h4 className="text-lg font-semibold text-luxury-secondary">Total This Month</h4>
                    </div>
                    <p className="text-3xl font-bold text-luxury-primary">{formatCurrency(summary.totalAmount)}</p>
                </div>
                <div className="luxury-card text-center">
                    <div className="flex items-center justify-center mb-2">
                        <TrendingUp className="w-6 h-6 text-luxury-accent mr-2" />
                        <h4 className="text-lg font-semibold text-luxury-secondary">Average per Transaction</h4>
                    </div>
                    <p className="text-3xl font-bold text-luxury-accent">{formatCurrency(summary.averageAmount)}</p>
                </div>
                <div className="luxury-card text-center">
                    <div className="flex items-center justify-center mb-2">
                        <Calendar className="w-6 h-6 text-luxury-success mr-2" />
                        <h4 className="text-lg font-semibold text-luxury-secondary">Transactions</h4>
                    </div>
                    <p className="text-3xl font-bold text-luxury-success">{summary.transactionCount}</p>
                </div>
            </div>
        </div>
    )
}

export default ExpensesPage
