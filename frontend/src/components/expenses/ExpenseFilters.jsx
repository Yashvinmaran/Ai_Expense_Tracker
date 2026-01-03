
import { useState } from 'react'
import { LuxuryButton } from '../ui/PremiumComponents'
import { Search, Filter, X, Sparkles, SortAsc, SortDesc } from 'lucide-react'

const ExpenseFilters = ({ filters, onFiltersChange }) => {
    const [localFilters, setLocalFilters] = useState(filters)
    const [isExpanded, setIsExpanded] = useState(false)

    const handleInputChange = (field, value) => {
        const newFilters = { ...localFilters, [field]: value }
        setLocalFilters(newFilters)
    }

    const handleApplyFilters = () => {
        onFiltersChange(localFilters)
    }

    const handleClearFilters = () => {
        const clearedFilters = {
            search: '',
            category: '',
            dateRange: '',
            sortBy: 'date',
            sortOrder: 'desc'
        }
        setLocalFilters(clearedFilters)
        onFiltersChange(clearedFilters)
    }

    const hasActiveFilters = Object.values(localFilters).some(value => value !== '' && value !== 'date' && value !== 'desc')

    const categories = [
        { value: '', label: 'All Categories' },
        { value: 'Food & Dining', label: '🍽️ Food & Dining' },
        { value: 'Transportation', label: '🚗 Transportation' },
        { value: 'Shopping', label: '🛍️ Shopping' },
        { value: 'Entertainment', label: '🎬 Entertainment' },
        { value: 'Bills & Utilities', label: '📄 Bills & Utilities' },
        { value: 'Healthcare', label: '🏥 Healthcare' },
        { value: 'Travel', label: '✈️ Travel' },
        { value: 'Others', label: '📦 Others' }
    ]

    const dateRanges = [
        { value: '', label: 'All Time' },
        { value: 'today', label: 'Today' },
        { value: 'week', label: 'This Week' },
        { value: 'month', label: 'This Month' },
        { value: 'quarter', label: 'This Quarter' },
        { value: 'year', label: 'This Year' }
    ]

    const sortOptions = [
        { value: 'date', label: 'Sort by Date' },
        { value: 'amount', label: 'Sort by Amount' },
        { value: 'category', label: 'Sort by Category' },
        { value: 'description', label: 'Sort by Description' }
    ]

    return (
        <div className="space-y-6 animate-fade-in-up">
            {/* Quick Search Bar */}
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-luxury-surface/50" />
                </div>
                <input
                    type="text"
                    placeholder="Search luxury expenses..."
                    value={localFilters.search}
                    onChange={(e) => handleInputChange('search', e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-luxury-glass border border-luxury-glass-border rounded-luxury text-luxury-secondary placeholder-luxury-surface/50 focus:outline-none focus:ring-2 focus:ring-luxury-accent/50 focus:border-luxury-accent backdrop-blur-sm transition-all duration-300"
                />
            </div>

            {/* Filter Toggle */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Filter className="h-5 w-5 text-luxury-accent" />
                    <span className="text-luxury-secondary font-medium">Premium Filters</span>
                    {hasActiveFilters && (
                        <div className="px-2 py-1 bg-luxury-accent/20 text-luxury-accent text-xs rounded-full font-medium">
                            Active
                        </div>
                    )}
                </div>
                <LuxuryButton
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-luxury-surface/70 hover:text-luxury-secondary"
                >
                    <Sparkles className="h-4 w-4 mr-2" />
                    {isExpanded ? 'Hide Filters' : 'Show Advanced Filters'}
                </LuxuryButton>
            </div>

            {/* Advanced Filters */}
            {isExpanded && (
                <div className="animate-slide-in-from-top space-y-6">
                    <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Category Filter */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-luxury-secondary">Category</label>
                                <div className="relative">
                                    <select
                                        value={localFilters.category}
                                        onChange={(e) => handleInputChange('category', e.target.value)}
                                        className="w-full px-4 py-3 bg-luxury-glass border border-luxury-glass-border rounded-luxury text-luxury-secondary focus:outline-none focus:ring-2 focus:ring-luxury-accent/50 focus:border-luxury-accent backdrop-blur-sm transition-all duration-300 appearance-none cursor-pointer"
                                    >
                                        {categories.map((category) => (
                                            <option key={category.value} value={category.value} className="bg-luxury-background">
                                                {category.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Date Range */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-luxury-secondary">Date Range</label>
                                <div className="relative">
                                    <select
                                        value={localFilters.dateRange}
                                        onChange={(e) => handleInputChange('dateRange', e.target.value)}
                                        className="w-full px-4 py-3 bg-luxury-glass border border-luxury-glass-border rounded-luxury text-luxury-secondary focus:outline-none focus:ring-2 focus:ring-luxury-accent/50 focus:border-l backdrop-blur-sm transition-all duration-300 appearance-none cursoruxury-accent-pointer"
                                    >
                                        {dateRanges.map((range) => (
                                            <option key={range.value} value={range.value} className="bg-luxury-background">
                                                {range.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Sort By */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-luxury-secondary">Sort By</label>
                                <div className="relative">
                                    <select
                                        value={localFilters.sortBy}
                                        onChange={(e) => handleInputChange('sortBy', e.target.value)}
                                        className="w-full px-4 py-3 bg-luxury-glass border border-luxury-glass-border rounded-luxury text-luxury-secondary focus:outline-none focus:ring-2 focus:ring-luxury-accent/50 focus:border-luxury-accent backdrop-blur-sm transition-all duration-300 appearance-none cursor-pointer"
                                    >
                                        {sortOptions.map((option) => (
                                            <option key={option.value} value={option.value} className="bg-luxury-background">
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Sort Order */}
                        <div className="mt-6 pt-6 border-t border-luxury-glass-border">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    {localFilters.sortOrder === 'desc' ? (
                                        <SortDesc className="h-4 w-4 text-luxury-accent" />
                                    ) : (
                                        <SortAsc className="h-4 w-4 text-luxury-accent" />
                                    )}

                                    <span className="text-sm font-medium text-luxury-secondary">Sort Order</span>
                                </div>
                                <div className="flex gap-2">
                                    <LuxuryButton
                                        variant={localFilters.sortOrder === 'desc' ? 'primary' : 'ghost'}
                                        size="sm"
                                        onClick={() => handleInputChange('sortOrder', 'desc')}
                                        className="min-w-[100px]"
                                    >
                                        Descending
                                    </LuxuryButton>
                                    <LuxuryButton
                                        variant={localFilters.sortOrder === 'asc' ? 'primary' : 'ghost'}
                                        size="sm"
                                        onClick={() => handleInputChange('sortOrder', 'asc')}
                                        className="min-w-[100px]"
                                    >
                                        Ascending
                                    </LuxuryButton>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
                <LuxuryButton onClick={handleApplyFilters} shimmer>
                    <Filter className="h-4 w-4 mr-2" />
                    Apply Premium Filters
                </LuxuryButton>
                {hasActiveFilters && (
                    <LuxuryButton variant="outline" onClick={handleClearFilters}>
                        <X className="h-4 w-4 mr-2" />
                        Clear All
                    </LuxuryButton>
                )}
            </div>
        </div >
    )
}

export default ExpenseFilters
