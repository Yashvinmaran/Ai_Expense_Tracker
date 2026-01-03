import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Lightbulb, TrendingUp, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

const AITipsCard = () => {
    const [currentTip, setCurrentTip] = useState(null)
    const [loading, setLoading] = useState(false)

    // Sample AI tips
    const tips = [
        {
            id: 1,
            title: "Smart Spending Alert",
            content: "Your dining expenses are 23% higher this month. Consider meal planning to save $150.",
            type: "warning",
            icon: "🍽️"
        },
        {
            id: 2,
            title: "Budget Optimization",
            content: "Based on your spending patterns, you could save $200 by switching to a cheaper grocery store.",
            type: "suggestion",
            icon: "💡"
        },
        {
            id: 3,
            title: "Savings Opportunity",
            content: "You've been under budget for 3 months! Consider moving the extra $300 to your savings account.",
            type: "positive",
            icon: "🎯"
        },
        {
            id: 4,
            title: "Trend Analysis",
            content: "Your utility bills decreased by 15% this month. Great job on energy conservation!",
            type: "positive",
            icon: "⚡"
        }
    ]

    useEffect(() => {
        // Set initial tip
        setCurrentTip(tips[0])
    }, [])

    const refreshTip = () => {
        setLoading(true)
        // Simulate AI processing
        setTimeout(() => {
            const randomTip = tips[Math.floor(Math.random() * tips.length)]
            setCurrentTip(randomTip)
            setLoading(false)
        }, 1500)
    }

    const getTypeStyles = (type) => {
        switch (type) {
            case 'warning':
                return {
                    border: 'border-yellow-200',
                    bg: 'bg-yellow-50',
                    text: 'text-yellow-800',
                    icon: 'text-yellow-600'
                }
            case 'suggestion':
                return {
                    border: 'border-blue-200',
                    bg: 'bg-blue-50',
                    text: 'text-blue-800',
                    icon: 'text-blue-600'
                }
            case 'positive':
                return {
                    border: 'border-green-200',
                    bg: 'bg-green-50',
                    text: 'text-green-800',
                    icon: 'text-green-600'
                }
            default:
                return {
                    border: 'border-gray-200',
                    bg: 'bg-gray-50',
                    text: 'text-gray-800',
                    icon: 'text-gray-600'
                }
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-yellow-500" />
                        AI Smart Tips
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={refreshTip}
                        disabled={loading}
                    >
                        {loading ? (
                            <RefreshCw className="h-4 w-4 animate-spin" />
                        ) : (
                            'Refresh'
                        )}
                    </Button>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {currentTip && (
                    <div className={cn(
                        'p-4 rounded-lg border',
                        getTypeStyles(currentTip.type).border,
                        getTypeStyles(currentTip.type).bg
                    )}>
                        <div className="flex items-start gap-3">
                            <div className="text-2xl">{currentTip.icon}</div>
                            <div className="flex-1">
                                <h4 className={cn(
                                    'font-semibold mb-2',
                                    getTypeStyles(currentTip.type).text
                                )}>
                                    {currentTip.title}
                                </h4>
                                <p className={cn(
                                    'text-sm',
                                    getTypeStyles(currentTip.type).text
                                )}>
                                    {currentTip.content}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Quick Actions */}
                <div className="space-y-2">
                    <h5 className="text-sm font-medium text-gray-700">Quick Actions</h5>
                    <div className="grid grid-cols-2 gap-2">
                        <Link to="/expenses">
                            <Button variant="outline" size="sm" className="w-full">
                                View Expenses
                            </Button>
                        </Link>
                        <Link to="/ai-tips">
                            <Button variant="outline" size="sm" className="w-full">
                                <TrendingUp className="h-4 w-4 mr-2" />
                                More Tips
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* AI Status */}
                <div className="text-xs text-gray-500 text-center pt-2 border-t">
                    <div className="flex items-center justify-center gap-2">
                        <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                        AI analysis active
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default AITipsCard
