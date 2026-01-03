import { useState } from 'react'
import { Button } from '../ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'
import { Input } from '../ui/input'
import { MoreVertical, Edit, Trash2, Copy, Share } from 'lucide-react'

const ExpenseActions = ({ expense, onEdit, onDelete, onDuplicate }) => {
    const [isOpen, setIsOpen] = useState(false)

    const handleDuplicate = () => {
        onDuplicate?.(expense)
        setIsOpen(false)
    }

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: 'Expense',
                text: `${expense.description}: $${expense.amount}`,
                url: window.location.href
            })
        } else {
            // Fallback for browsers that don't support Web Share API
            navigator.clipboard.writeText(`${expense.description}: $${expense.amount}`)
            alert('Expense details copied to clipboard!')
        }
        setIsOpen(false)
    }

    return (
        <div className="relative">
            <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-400 hover:text-gray-600"
            >
                <MoreVertical className="h-4 w-4" />
            </Button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute right-0 z-20 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
                        <div className="py-1">
                            <button
                                onClick={() => {
                                    onEdit()
                                    setIsOpen(false)
                                }}
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                            </button>

                            {onDuplicate && (
                                <button
                                    onClick={handleDuplicate}
                                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                >
                                    <Copy className="h-4 w-4 mr-2" />
                                    Duplicate
                                </button>
                            )}

                            <button
                                onClick={handleShare}
                                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                <Share className="h-4 w-4 mr-2" />
                                Share
                            </button>

                            <hr className="my-1" />

                            <button
                                onClick={() => {
                                    if (window.confirm('Are you sure you want to delete this expense?')) {
                                        onDelete()
                                    }
                                    setIsOpen(false)
                                }}
                                className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default ExpenseActions
