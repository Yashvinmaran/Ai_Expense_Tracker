import { useState } from 'react'
import { Button } from '../ui/button'
import { ChevronDown } from 'lucide-react'

const categories = [
    'Food & Dining',
    'Transportation',
    'Shopping',
    'Entertainment',
    'Bills & Utilities',
    'Healthcare',
    'Travel',
    'Education',
    'Personal Care',
    'Others'
]

const CategorySelect = ({ value, onChange, placeholder = "Select category" }) => {
    const [isOpen, setIsOpen] = useState(false)

    const handleSelect = (category) => {
        onChange(category)
        setIsOpen(false)
    }

    return (
        <div className="relative">
            <Button
                variant="outline"
                className="w-full justify-between"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={value ? 'text-gray-900' : 'text-gray-500'}>
                    {value || placeholder}
                </span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </Button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute z-20 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                        {categories.map((category) => (
                            <button
                                key={category}
                                type="button"
                                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
                                onClick={() => handleSelect(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

export default CategorySelect
