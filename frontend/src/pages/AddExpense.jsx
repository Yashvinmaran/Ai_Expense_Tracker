import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ExpenseForm from '../components/expenses/ExpenseForm'
import SuccessAnimation from '../components/expenses/SuccessAnimation'
import { useToast } from '../hooks/useToast'
import { useRealtimeExpenses } from '../hooks/useRealtimeExpenses'


const AddExpense = () => {
    const navigate = useNavigate()
    const [showSuccess, setShowSuccess] = useState(false)
    const [newExpense, setNewExpense] = useState(null)
    const [submitting, setSubmitting] = useState(false)

    // Premium toast notifications
    const { success, error } = useToast()

    // Use real-time expenses hook for immediate updates
    const { addExpense } = useRealtimeExpenses(0) // Disable polling for add expense

    const handleSubmit = async (expenseData) => {
        try {
            setSubmitting(true)

            // Use real-time expense service which triggers immediate refresh
            const createdExpense = await addExpense(expenseData)

            setNewExpense(createdExpense)

            // Premium success notification
            success(
                `Your expense of ${expenseData.category} for $${expenseData.amount} has been added to your premium collection!`,
                {
                    title: 'Expense Added Successfully!',
                    duration: 4000
                }
            )

            setShowSuccess(true)

            // Redirect after animation
            setTimeout(() => {
                navigate('/expenses')
            }, 2000)
        } catch (error) {
            console.error('Error adding expense:', error)

            // Premium error notification
            error(
                'Failed to add expense. Please check your connection and try again.',
                {
                    title: 'Premium Service Unavailable',
                    action: {
                        label: 'Retry',
                        handler: () => handleSubmit(expenseData)
                    }
                }
            )

            throw error
        } finally {
            setSubmitting(false)
        }
    }

    const handleCancel = () => {
        navigate('/expenses')
    }

    if (showSuccess) {
        return (
            <SuccessAnimation
                expense={newExpense}
                message="Expense added successfully!"
            />
        )
    }

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Add New Expense</h1>
                <p className="text-gray-600">Fill in the details below to track your expense</p>
            </div>

            <ExpenseForm
                onSubmit={handleSubmit}
                onCancel={handleCancel}
                submitting={submitting}
            />
        </div>
    )
}

export default AddExpense
