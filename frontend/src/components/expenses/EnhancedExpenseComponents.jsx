// ========================================
// Enhanced Expense Management Components
// ========================================

import React, { useState } from 'react'
import { Filter, Download, Upload } from 'lucide-react'

// Expense Templates Component
export const ExpenseTemplates = ({ onSelectTemplate, onClose }) => {
    const templates = [
        {
            id: 'coffee',
            name: 'Coffee Shop',
            amount: 4.50,
            category: 'Food & Dining',
            note: 'Morning coffee routine',
            icon: '☕'
        },
        {
            id: 'gas',
            name: 'Gas Station',
            amount: 45.00,
            category: 'Transportation',
            note: 'Fuel for car',
            icon: '⛽'
        },
        {
            id: 'groceries',
            name: 'Groceries',
            amount: 85.20,
            category: 'Shopping',
            note: 'Weekly groceries',
            icon: '🛒'
        },
        {
            id: 'lunch',
            name: 'Lunch',
            amount: 12.50,
            category: 'Food & Dining',
            note: 'Work lunch',
            icon: '🍽️'
        },
        {
            id: 'subscription',
            name: 'Netflix',
            amount: 15.99,
            category: 'Entertainment',
            note: 'Monthly subscription',
            icon: '📺'
        },
        {
            id: 'pharmacy',
            name: 'Pharmacy',
            amount: 25.00,
            category: 'Healthcare',
            note: 'Prescription medication',
            icon: '💊'
        }
    ]

    return (
        <div className="luxury-card">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-luxury-secondary">Quick Templates</h3>
                <button
                    onClick={onClose}
                    className="text-luxury-surface/60 hover:text-luxury-secondary transition-colors"
                >
                    ✕
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {templates.map((template) => (
                    <button
                        key={template.id}
                        onClick={() => onSelectTemplate(template)}
                        className="flex items-center gap-3 p-3 glass-dark rounded-lg hover:bg-luxury-glass/50 transition-colors text-left"
                    >
                        <span className="text-2xl">{template.icon}</span>
                        <div>
                            <p className="font-medium text-luxury-surface">{template.name}</p>
                            <p className="text-sm text-luxury-surface/60">
                                {template.category} • ${template.amount}
                            </p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    )
}

// Bulk Operations Component
export const BulkOperations = ({
    selectedExpenses,
    onBulkDelete,
    onBulkEdit,
    onBulkCategorize,
    onClose
}) => {
    const [operationType, setOperationType] = useState('')
    const [loading, setLoading] = useState(false)

    const handleOperation = async () => {
        if (!operationType) return

        setLoading(true)
        try {
            switch (operationType) {
                case 'delete':
                    if (window.confirm(`Delete ${selectedExpenses.length} expenses?`)) {
                        await onBulkDelete(selectedExpenses.map(exp => exp.id))
                    }
                    break
                case 'edit':
                    onBulkEdit(selectedExpenses)
                    break
                case 'categorize':
                    onBulkCategorize(selectedExpenses)
                    break
            }
            onClose()
        } catch (error) {
            console.error('Bulk operation failed:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="luxury-card">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-luxury-secondary">
                    Bulk Operations ({selectedExpenses.length} selected)
                </h3>
                <button
                    onClick={onClose}
                    className="text-luxury-surface/60 hover:text-luxury-secondary transition-colors"
                >
                    ✕
                </button>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-luxury-surface mb-2">
                        Select Operation
                    </label>
                    <select
                        value={operationType}
                        onChange={(e) => setOperationType(e.target.value)}
                        className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                    >
                        <option value="">Choose an operation...</option>
                        <option value="delete">Delete Selected</option>
                        <option value="edit">Edit Selected</option>
                        <option value="categorize">Change Category</option>
                    </select>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={handleOperation}
                        disabled={!operationType || loading}
                        className="luxury-button flex-1"
                    >
                        {loading ? 'Processing...' : 'Execute Operation'}
                    </button>
                    <button
                        onClick={onClose}
                        className="luxury-button border-luxury-surface/30"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    )
}

// Advanced Filters Component
export const AdvancedFilters = ({
    filters,
    onFiltersChange,
    onApply,
    onSaveFilter,
    onClear
}) => {
    const [savedFilters, setSavedFilters] = useState([])
    const [saveFilterName, setSaveFilterName] = useState('')

    const handleSaveFilter = () => {
        if (!saveFilterName.trim()) return

        const newFilter = {
            id: Date.now(),
            name: saveFilterName,
            filters: { ...filters }
        }

        setSavedFilters(prev => [...prev, newFilter])
        setSaveFilterName('')
    }

    return (
        <div className="luxury-card">
            <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-luxury-secondary" />
                <h3 className="text-lg font-semibold text-luxury-secondary">Advanced Filters</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <label className="block text-sm font-medium text-luxury-surface mb-2">Date Range</label>
                    <div className="flex gap-2">
                        <input
                            type="date"
                            value={filters.fromDate || ''}
                            onChange={(e) => onFiltersChange({ ...filters, fromDate: e.target.value })}
                            className="flex-1 p-2 bg-luxury-background border border-luxury-glass-border rounded text-luxury-surface text-sm"
                        />
                        <input
                            type="date"
                            value={filters.toDate || ''}
                            onChange={(e) => onFiltersChange({ ...filters, toDate: e.target.value })}
                            className="flex-1 p-2 bg-luxury-background border border-luxury-glass-border rounded text-luxury-surface text-sm"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-luxury-surface mb-2">Amount Range</label>
                    <div className="flex gap-2">
                        <input
                            type="number"
                            step="0.01"
                            placeholder="Min"
                            value={filters.minAmount || ''}
                            onChange={(e) => onFiltersChange({ ...filters, minAmount: e.target.value })}
                            className="flex-1 p-2 bg-luxury-background border border-luxury-glass-border rounded text-luxury-surface text-sm"
                        />
                        <input
                            type="number"
                            step="0.01"
                            placeholder="Max"
                            value={filters.maxAmount || ''}
                            onChange={(e) => onFiltersChange({ ...filters, maxAmount: e.target.value })}
                            className="flex-1 p-2 bg-luxury-background border border-luxury-glass-border rounded text-luxury-surface text-sm"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-luxury-surface mb-2">Tags</label>
                    <input
                        type="text"
                        placeholder="Comma-separated tags"
                        value={filters.tags || ''}
                        onChange={(e) => onFiltersChange({ ...filters, tags: e.target.value })}
                        className="w-full p-2 bg-luxury-background border border-luxury-glass-border rounded text-luxury-surface text-sm"
                    />
                </div>
            </div>

            {/* Saved Filters */}
            {savedFilters.length > 0 && (
                <div className="mt-4">
                    <label className="block text-sm font-medium text-luxury-surface mb-2">Saved Filters</label>
                    <div className="flex gap-2 flex-wrap">
                        {savedFilters.map((filter) => (
                            <button
                                key={filter.id}
                                onClick={() => onFiltersChange(filter.filters)}
                                className="px-3 py-1 bg-luxury-glass text-luxury-surface rounded text-sm hover:bg-luxury-secondary/20"
                            >
                                {filter.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Save Current Filter */}
            <div className="mt-4 flex gap-2">
                <input
                    type="text"
                    placeholder="Save filter as..."
                    value={saveFilterName}
                    onChange={(e) => setSaveFilterName(e.target.value)}
                    className="flex-1 p-2 bg-luxury-background border border-luxury-glass-border rounded text-luxury-surface text-sm"
                />
                <button
                    onClick={handleSaveFilter}
                    className="luxury-button text-sm"
                >
                    Save
                </button>
            </div>

            <div className="flex gap-3 mt-4">
                <button onClick={onApply} className="luxury-button flex-1">
                    Apply Filters
                </button>
                <button onClick={onClear} className="luxury-button border-luxury-surface/30">
                    Clear All
                </button>
            </div>
        </div>
    )
}

// Export/Import Component
export const ImportExport = ({ onImport, onExport, onClose }) => {
    const [importFile, setImportFile] = useState(null)
    const [importFormat, setImportFormat] = useState('csv')
    const [loading, setLoading] = useState(false)

    const handleImport = async () => {
        if (!importFile) return

        setLoading(true)
        try {
            const formData = new FormData()
            formData.append('file', importFile)
            formData.append('format', importFormat)

            await onImport(formData)
            onClose()
        } catch (error) {
            console.error('Import failed:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleExport = async (format) => {
        setLoading(true)
        try {
            await onExport(format)
        } catch (error) {
            console.error('Export failed:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="luxury-card">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-luxury-secondary">Import/Export Data</h3>
                <button
                    onClick={onClose}
                    className="text-luxury-surface/60 hover:text-luxury-secondary transition-colors"
                >
                    ✕
                </button>
            </div>

            <div className="space-y-6">
                {/* Export Section */}
                <div>
                    <h4 className="font-medium text-luxury-surface mb-3">Export Expenses</h4>
                    <div className="grid grid-cols-3 gap-3">
                        <button
                            onClick={() => handleExport('csv')}
                            disabled={loading}
                            className="luxury-button text-sm"
                        >
                            <Download className="w-4 h-4 mr-2" />
                            CSV
                        </button>
                        <button
                            onClick={() => handleExport('xlsx')}
                            disabled={loading}
                            className="luxury-button text-sm"
                        >
                            <Download className="w-4 h-4 mr-2" />
                            Excel
                        </button>
                        <button
                            onClick={() => handleExport('pdf')}
                            disabled={loading}
                            className="luxury-button text-sm"
                        >
                            <Download className="w-4 h-4 mr-2" />
                            PDF
                        </button>
                    </div>
                </div>

                {/* Import Section */}
                <div>
                    <h4 className="font-medium text-luxury-surface mb-3">Import Expenses</h4>
                    <div className="space-y-3">
                        <div>
                            <label className="block text-sm font-medium text-luxury-surface mb-2">
                                File Format
                            </label>
                            <select
                                value={importFormat}
                                onChange={(e) => setImportFormat(e.target.value)}
                                className="w-full p-2 bg-luxury-background border border-luxury-glass-border rounded text-luxury-surface text-sm"
                            >
                                <option value="csv">CSV</option>
                                <option value="xlsx">Excel (XLSX)</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-luxury-surface mb-2">
                                Select File
                            </label>
                            <input
                                type="file"
                                accept={importFormat === 'csv' ? '.csv' : '.xlsx'}
                                onChange={(e) => setImportFile(e.target.files[0])}
                                className="w-full p-2 bg-luxury-background border border-luxury-glass-border rounded text-luxury-surface text-sm"
                            />
                        </div>

                        <button
                            onClick={handleImport}
                            disabled={!importFile || loading}
                            className="luxury-button w-full"
                        >
                            {loading ? 'Importing...' : 'Import Data'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
