import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { cn } from '../../utils/cn'
import { CheckCircle, X, ExternalLink, Save } from 'lucide-react'

const TipCard = ({ tip, onAction }) => {
    const [dismissed, setDismissed] = useState(false)

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high':
                return 'border-red-200 bg-red-50'
            case 'medium':
                return 'border-yellow-200 bg-yellow-50'
            case 'low':
                return 'border-green-200 bg-green-50'
            default:
                return 'border-gray-200 bg-gray-50'
        }
    }

    const getPriorityIcon = (priority) => {
        switch (priority) {
            case 'high':
                return '🔴'
            case 'medium':
                return '🟡'
            case 'low':
                return '🟢'
            default:
                return '⚪'
        }
    }

    const handleDismiss = () => {
        setDismissed(true)
        onAction?.(tip.id, 'dismiss')
    }

    const handleSave = () => {
        onAction?.(tip.id, 'save')
    }

    const handleApply = () => {
        onAction?.(tip.id, 'apply')
    }

    if (dismissed) {
        return null
    }

    return (
        <Card className={cn(
            'transition-all duration-300 hover:shadow-md',
            getPriorityColor(tip.priority)
        )}>
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="text-2xl">{tip.icon}</div>
                        <div>
                            <CardTitle className="text-lg">{tip.title}</CardTitle>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs px-2 py-1 bg-white rounded-full text-gray-600">
                                    {tip.category}
                                </span>
                                <span className="text-xs text-gray-500">
                                    {getPriorityIcon(tip.priority)} {tip.priority} priority
                                </span>
                            </div>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleDismiss}
                        className="text-gray-400 hover:text-gray-600"
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                <p className="text-sm text-gray-700 leading-relaxed">
                    {tip.content}
                </p>

                {tip.potentialSavings > 0 && (
                    <div className="bg-white bg-opacity-70 rounded-lg p-3">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm font-medium text-green-800">
                                Potential savings: ${tip.potentialSavings}/year
                            </span>
                        </div>
                    </div>
                )}

                <div className="flex gap-2 pt-2">
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={handleSave}
                        className="flex-1"
                    >
                        <Save className="h-4 w-4 mr-2" />
                        Save
                    </Button>
                    <Button
                        size="sm"
                        onClick={handleApply}
                        className="flex-1"
                    >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Apply
                    </Button>
                </div>

                <div className="text-xs text-gray-500 text-center pt-2 border-t">
                    AI generated • {new Date().toLocaleDateString()}
                </div>
            </CardContent>
        </Card>
    )
}

export default TipCard
