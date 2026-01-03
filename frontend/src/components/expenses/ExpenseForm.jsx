import { useState } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import CategorySelect from './CategorySelect'
import LoadingSpinner from '../ui/LoadingSpinner'

const ExpenseForm = ({ onSubmit, onCancel, initialData = null }) => {
    const [formData, setFormData] = useState({
        description: initialData?.description || '',
        category: initialData?.category || '',
        amount: initialData?.amount?.toString() || '',
        date: initialData?.date || new Date().toISOString().split('T')[0],
        paymentMethod: initialData?.paymentMethod || '',
        notes: initialData?.notes || ''
    })
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: ''
            }))
        }
    }

    const validateForm = () => {
        const newErrors = {}

        if (!formData.description.trim()) {
            newErrors.description = 'Description is required'
        }

        if (!formData.category) {
            newErrors.category = 'Category is required'
        }

        if (!formData.amount || parseFloat(formData.amount) <= 0) {
            newErrors.amount = 'Please enter a valid amount'
        }

        if (!formData.date) {
            newErrors.date = 'Date is required'
        }

        if (!formData.paymentMethod.trim()) {
            newErrors.paymentMethod = 'Payment method is required'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!validateForm()) return

        setLoading(true)
        try {
            await onSubmit({
                ...formData,
                amount: parseFloat(formData.amount)
            })
        } catch (error) {
            setErrors({ submit: 'Failed to save expense. Please try again.' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {errors.submit && (
                <div className="rounded-md bg-red-50 p-4">
                    <p className="text-sm text-red-800">{errors.submit}</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Description */}
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description *
                    </label>
                    <Input
                        type="text"
                        value={formData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        placeholder="What did you spend on?"
                        className={errors.description ? 'border-red-500' : ''}
                    />
                    {errors.description && (
                        <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                    )}
                </div>

                {/* Category */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category *
                    </label>
                    <CategorySelect
                        value={formData.category}
                        onChange={(value) => handleInputChange('category', value)}
                        placeholder="Select category"
                    />
                    {errors.category && (
                        <p className="mt-1 text-sm text-red-600">{errors.category}</p>
                    )}
                </div>

                {/* Amount */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Amount *
                    </label>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                        <Input
                            type="number"
                            step="0.01"
                            value={formData.amount}
                            onChange={(e) => handleInputChange('amount', e.target.value)}
                            placeholder="0.00"
                            pl-8 className={` ${errors.amount ? 'border-red-500' : ''}`}
                        />
                    </div>
                    {errors.amount && (
                        <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
                    )}
                </div>

                {/* Date */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date *
                    </label>
                    <Input
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleInputChange('date', e.target.value)}
                        className={errors.date ? 'border-red-500' : ''}
                    />
                    {errors.date && (
                        <p className="mt-1 text-sm text-red-600">{errors.date}</p>
                    )}
                </div>

                {/* Payment Method */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Payment Method *
                    </label>
                    <Input
                        type="text"
                        value={formData.paymentMethod}
                        onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                        placeholder="Credit Card, Cash, etc."
                        className={errors.paymentMethod ? 'border-red-500' : ''}
                    />
                    {errors.paymentMethod && (
                        <p className="mt-1 text-sm text-red-600">{errors.paymentMethod}</p>
                    )}
                </div>

                {/* Notes */}
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Notes (Optional)
                    </label>
                    <textarea
                        value={formData.notes}
                        onChange={(e) => handleInputChange('notes', e.target.value)}
                        placeholder="Additional notes about this expense..."
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-end gap-4 pt-6 border-t">
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <LoadingSpinner className="mr-2" />
                            Saving...
                        </>
                    ) : (
                        initialData ? 'Update Expense' : 'Add Expense'
                    )}
                </Button>
            </div>
        </form>
    )
}

export default ExpenseForm
