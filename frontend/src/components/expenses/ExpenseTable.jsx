
import { useState } from 'react'
import ExpenseItem from './ExpenseItem'
import ExpenseActions from './ExpenseActions'
import { LuxuryButton } from '../ui/PremiumComponents'
import { formatCurrency } from '../../utils/cn'
import { Crown, Trash2, CheckCircle, TrendingUp } from 'lucide-react'


const ExpenseTable = ({ expenses, onExpenseUpdate, onExpenseDelete }) => {
    const [selectedExpenses, setSelectedExpenses] = useState([])
    const [editingId, setEditingId] = useState(null)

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
            setSelectedExpenses(expenses.map(expense => expense.id))
        }
    }

    const handleEdit = (expenseId) => {
        setEditingId(expenseId)
    }


    const handleDelete = async (expenseId) => {
        if (window.confirm('Are you sure you want to delete this expense?')) {
            if (onExpenseDelete) {
                try {
                    await onExpenseDelete(expenseId)
                } catch (error) {
                    console.error('Failed to delete expense:', error)
                }
            } else {
                onExpenseUpdate()
            }
        }
    }

    const handleBulkDelete = async () => {
        if (window.confirm(`Are you sure you want to delete ${selectedExpenses.length} expenses?`)) {
            if (onExpenseDelete) {
                try {
                    // Delete all selected expenses
                    const deletePromises = selectedExpenses.map(id => onExpenseDelete(id))
                    await Promise.all(deletePromises)
                } catch (error) {
                    console.error('Failed to delete expenses:', error)
                }
            } else {
                onExpenseUpdate()
            }
            setSelectedExpenses([])
        }
    }

    const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0)

    if (expenses.length === 0) {
        return (
            <div className="text-center py-20 animate-fade-in-up">
                <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-24 h-24 bg-premium-gradient rounded-full opacity-20 animate-pulse"></div>
                    </div>
                    <Crown className="relative mx-auto h-12 w-12 text-luxury-surface/50 animate-float" />
                </div>
                <h3 className="text-2xl font-luxury font-semibold text-luxury-secondary mb-3">
                    No Luxury Expenses Found
                </h3>
                <p className="text-luxury-surface/70 mb-6 max-w-md mx-auto">
                    Your premium expense collection awaits. Start tracking your luxury lifestyle.
                </p>
                <div className="inline-flex items-center px-4 py-2 bg-luxury-glass border border-luxury-glass-border rounded-luxury text-sm text-luxury-surface/70">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Begin your premium journey
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6 animate-fade-in-up">
            {/* Premium Bulk Actions */}
            {selectedExpenses.length > 0 && (
                <div className="animate-slide-in-from-top">
                    <div className="bg-premium-gradient/10 border border-luxury-accent/30 rounded-luxury p-4 backdrop-blur-sm">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="h-5 w-5 text-luxury-accent animate-glow" />
                                <span className="text-luxury-secondary font-medium">
                                    {selectedExpenses.length} premium expense{selectedExpenses.length !== 1 ? 's' : ''} selected
                                </span>
                            </div>
                            <div className="flex gap-2">
                                <LuxuryButton
                                    variant="outline"
                                    size="sm"
                                    onClick={handleBulkDelete}
                                    className="text-luxury-warning hover:bg-luxury-warning/10"
                                >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Remove Selected
                                </LuxuryButton>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Luxury Table Container */}
            <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury overflow-hidden backdrop-blur-sm shadow-premium">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-premium-gradient/5 border-b border-luxury-glass-border">
                            <tr>
                                <th className="px-6 py-4 text-left">
                                    <input
                                        type="checkbox"
                                        checked={selectedExpenses.length === expenses.length && expenses.length > 0}
                                        onChange={handleSelectAll}
                                        className="h-4 w-4 text-luxury-accent focus:ring-luxury-accent border-luxury-glass-border rounded bg-luxury-glass"
                                    />
                                </th>
                                <th className="px-6 py-4 text-left text-sm font-luxury font-semibold text-luxury-secondary uppercase tracking-wider">
                                    <div className="flex items-center gap-2">
                                        <span>Date</span>
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-left text-sm font-luxury font-semibold text-luxury-secondary uppercase tracking-wider">
                                    Description
                                </th>
                                <th className="px-6 py-4 text-left text-sm font-luxury font-semibold text-luxury-secondary uppercase tracking-wider">
                                    Category
                                </th>
                                <th className="px-6 py-4 text-left text-sm font-luxury font-semibold text-luxury-secondary uppercase tracking-wider">
                                    Amount
                                </th>
                                <th className="px-6 py-4 text-left text-sm font-luxury font-semibold text-luxury-secondary uppercase tracking-wider">
                                    Payment Method
                                </th>
                                <th className="px-6 py-4 text-left text-sm font-luxury font-semibold text-luxury-secondary uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-luxury-glass-border">
                            {expenses.map((expense, index) => (
                                <ExpenseItem
                                    key={expense.id}
                                    expense={expense}
                                    isSelected={selectedExpenses.includes(expense.id)}
                                    isEditing={editingId === expense.id}
                                    onSelect={() => handleSelectExpense(expense.id)}
                                    onEdit={() => handleEdit(expense.id)}
                                    onDelete={() => handleDelete(expense.id)}
                                    onSave={() => {
                                        setEditingId(null)
                                        onExpenseUpdate()
                                    }}
                                    onCancel={() => setEditingId(null)}
                                    index={index}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Premium Summary */}
            <div className="bg-premium-gradient/5 border border-luxury-accent/20 rounded-luxury p-6 backdrop-blur-sm">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Crown className="h-5 w-5 text-luxury-accent" />
                        <span className="text-luxury-secondary font-medium">
                            Total: {expenses.length} premium expense{expenses.length !== 1 ? 's' : ''}
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <div className="text-2xl font-luxury font-bold text-luxury-accent">
                                {formatCurrency(totalAmount)}
                            </div>
                            <div className="text-sm text-luxury-surface/70">Total Investment</div>
                        </div>
                        <div className="text-right">
                            <div className="text-lg font-semibold text-luxury-secondary">
                                {formatCurrency(totalAmount / expenses.length)}
                            </div>
                            <div className="text-sm text-luxury-surface/70">Average</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ExpenseTable
