import { useEffect, useState } from 'react'
import { formatCurrency, formatDate } from '../../utils/cn'
import { CheckCircle } from 'lucide-react'

const SuccessAnimation = ({ expense, message = "Expense added successfully!" }) => {
    const [showAnimation, setShowAnimation] = useState(false)

    useEffect(() => {
        setShowAnimation(true)
    }, [])

    return (
        <div className="max-w-md mx-auto text-center">
            <div className={`transition-all duration-1000 ${showAnimation ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
                {/* Success Icon */}
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-6">
                    <CheckCircle className="h-10 w-10 text-green-600 animate-pulse" />
                </div>

                {/* Message */}
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{message}</h2>

                {/* Expense Summary */}
                {expense && (
                    <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                        <h3 className="text-sm font-medium text-gray-700 mb-3">Expense Summary:</h3>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Description:</span>
                                <span className="text-sm font-medium">{expense.description}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Category:</span>
                                <span className="text-sm font-medium">{expense.category}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Amount:</span>
                                <span className="text-sm font-medium text-green-600">{formatCurrency(expense.amount)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Date:</span>
                                <span className="text-sm font-medium">{formatDate(expense.date)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Payment:</span>
                                <span className="text-sm font-medium">{expense.paymentMethod}</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Fun Elements */}
                <div className="space-y-2 text-sm text-gray-600">
                    <p>✨ Your expense has been saved!</p>
                    <p>🎉 Great job tracking your spending!</p>
                </div>

                {/* Loading indicator */}
                <div className="mt-6">
                    <div className="flex justify-center">
                        <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Redirecting to expenses page...</p>
                </div>
            </div>
        </div>
    )
}

export default SuccessAnimation
