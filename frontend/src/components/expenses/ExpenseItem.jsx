
import { useState } from 'react'
import { LuxuryButton } from '../ui/PremiumComponents'
import CategorySelect from './CategorySelect'
import { formatCurrency, formatDate } from '../../utils/cn'
import { Edit, Trash2, Save, X, Crown, TrendingUp, Sparkles } from 'lucide-react'

const ExpenseItem = ({
    expense,
    isSelected,
    isEditing,
    onSelect,
    onEdit,
    onDelete,
    onSave,
    onCancel,
    index = 0
}) => {
    const [editData, setEditData] = useState({
        description: expense.description,
        category: expense.category,
        amount: expense.amount.toString(),
        date: expense.date,
        paymentMethod: expense.paymentMethod
    })

    const handleInputChange = (field, value) => {
        setEditData(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleSave = () => {
        if (!editData.description || !editData.category || !editData.amount) {
            alert('Please fill in all required fields')
            return
        }

        console.log('Saving expense:', editData)
        onSave()
    }

    const getLuxuryCategoryStyle = (category) => {
        const styles = {
            'Food & Dining': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
            'Transportation': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
            'Shopping': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
            'Entertainment': 'bg-pink-500/20 text-pink-300 border-pink-500/30',
            'Bills & Utilities': 'bg-red-500/20 text-red-300 border-red-500/30',
            'Healthcare': 'bg-green-500/20 text-green-300 border-green-500/30',
            'Travel': 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
            'Others': 'bg-gray-500/20 text-gray-300 border-gray-500/30'
        }
        return styles[category] || styles['Others']
    }

    const getPaymentMethodIcon = (method) => {
        if (method.toLowerCase().includes('credit')) return '💳'
        if (method.toLowerCase().includes('debit')) return '💰'
        if (method.toLowerCase().includes('paypal')) return '💙'
        if (method.toLowerCase().includes('cash')) return '💵'
        return '💎'
    }

    if (isEditing) {
        return (
            <tr className="bg-premium-gradient/5 animate-slide-in-from-left" style={{ animationDelay: `${index * 0.1}s` }}>
                <td className="px-6 py-4">
                    <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={onSelect}
                        className="h-4 w-4 text-luxury-accent focus:ring-luxury-accent border-luxury-glass-border rounded bg-luxury-glass"
                    />
                </td>
                <td className="px-6 py-4">
                    <input
                        type="date"
                        value={editData.date}
                        onChange={(e) => handleInputChange('date', e.target.value)}
                        className="w-full px-3 py-2 bg-luxury-glass border border-luxury-glass-border rounded-lg text-luxury-secondary focus:outline-none focus:ring-2 focus:ring-luxury-accent/50 text-sm backdrop-blur-sm"
                    />
                </td>
                <td className="px-6 py-4">
                    <input
                        type="text"
                        value={editData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        placeholder="Description"
                        className="w-full px-3 py-2 bg-luxury-glass border border-luxury-glass-border rounded-lg text-luxury-secondary focus:outline-none focus:ring-2 focus:ring-luxury-accent/50 text-sm placeholder-luxury-surface/50 backdrop-blur-sm"
                    />
                </td>
                <td className="px-6 py-4">
                    <div className="relative">
                        <select
                            value={editData.category}
                            onChange={(e) => handleInputChange('category', e.target.value)}
                            className="w-full px-3 py-2 bg-luxury-glass border border-luxury-glass-border rounded-lg text-luxury-secondary focus:outline-none focus:ring-2 focus:ring-luxury-accent/50 text-sm backdrop-blur-sm appearance-none cursor-pointer"
                        >
                            <option value="">Select Category</option>
                            <option value="Food & Dining">🍽️ Food & Dining</option>
                            <option value="Transportation">🚗 Transportation</option>
                            <option value="Shopping">🛍️ Shopping</option>
                            <option value="Entertainment">🎬 Entertainment</option>
                            <option value="Bills & Utilities">📄 Bills & Utilities</option>
                            <option value="Healthcare">🏥 Healthcare</option>
                            <option value="Travel">✈️ Travel</option>
                            <option value="Others">📦 Others</option>
                        </select>
                    </div>
                </td>
                <td className="px-6 py-4">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-surface/50">$</span>
                        <input
                            type="number"
                            step="0.01"
                            value={editData.amount}
                            onChange={(e) => handleInputChange('amount', e.target.value)}
                            placeholder="0.00"
                            className="w-full pl-8 pr-3 py-2 bg-luxury-glass border border-luxury-glass-border rounded-lg text-luxury-secondary focus:outline-none focus:ring-2 focus:ring-luxury-accent/50 text-sm placeholder-luxury-surface/50 backdrop-blur-sm"
                        />
                    </div>
                </td>
                <td className="px-6 py-4">
                    <input
                        type="text"
                        value={editData.paymentMethod}
                        onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                        placeholder="Payment Method"
                        className="w-full px-3 py-2 bg-luxury-glass border border-luxury-glass-border rounded-lg text-luxury-secondary focus:outline-none focus:ring-2 focus:ring-luxury-accent/50 text-sm placeholder-luxury-surface/50 backdrop-blur-sm"
                    />
                </td>
                <td className="px-6 py-4">
                    <div className="flex gap-2">
                        <LuxuryButton size="sm" variant="outline" onClick={handleSave} className="p-2">
                            <Save className="h-4 w-4" />
                        </LuxuryButton>
                        <LuxuryButton size="sm" variant="ghost" onClick={onCancel} className="p-2">
                            <X className="h-4 w-4" />
                        </LuxuryButton>
                    </div>
                </td>
            </tr>
        )
    }

    return (
        <tr className={`${isSelected ? 'bg-luxury-accent/10' : 'hover:bg-luxury-glass/50'} transition-all duration-300 animate-fade-in-up border-luxury-glass-border border-b`} style={{ animationDelay: `${index * 0.1}s` }}>
            <td className="px-6 py-4">
                <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={onSelect}
                    className="h-4 w-4 text-luxury-accent focus:ring-luxury-accent border-luxury-glass-border rounded bg-luxury-glass"
                />
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                    <div className="text-sm font-medium text-luxury-secondary">
                        {formatDate(expense.date)}
                    </div>
                </div>
            </td>
            <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                    <Crown className="h-4 w-4 text-luxury-accent" />
                    <span className="text-sm font-medium text-luxury-secondary">
                        {expense.description}
                    </span>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <span className={`inline-flex px-3 py-1.5 text-xs font-medium rounded-full border backdrop-blur-sm ${getLuxuryCategoryStyle(expense.category)}`}>
                    <Sparkles className="h-3 w-3 mr-1.5" />
                    {expense.category}
                </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-luxury-accent" />
                    <span className="text-sm font-bold text-luxury-accent">
                        {formatCurrency(expense.amount)}
                    </span>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                    <span className="text-lg">{getPaymentMethodIcon(expense.paymentMethod)}</span>
                    <span className="text-sm text-luxury-surface/80">
                        {expense.paymentMethod}
                    </span>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex gap-2">
                    <LuxuryButton
                        size="sm"
                        variant="ghost"
                        onClick={onEdit}
                        className="p-2 text-luxury-accent hover:bg-luxury-accent/10"
                    >
                        <Edit className="h-4 w-4" />
                    </LuxuryButton>
                    <LuxuryButton
                        size="sm"
                        variant="ghost"
                        onClick={onDelete}
                        className="p-2 text-luxury-warning hover:bg-luxury-warning/10"
                    >
                        <Trash2 className="h-4 w-4" />
                    </LuxuryButton>
                </div>
            </td>
        </tr>
    )
}

export default ExpenseItem
