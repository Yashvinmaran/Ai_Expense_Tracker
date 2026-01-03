import { useEffect, useRef } from 'react'

const CategoryPieChart = () => {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        const width = canvas.width = canvas.offsetWidth
        const height = canvas.height = 300

        // Sample data
        const data = [
            { label: 'Food & Dining', value: 850, color: '#3b82f6' },
            { label: 'Transportation', value: 420, color: '#10b981' },
            { label: 'Shopping', value: 380, color: '#f59e0b' },
            { label: 'Entertainment', value: 320, color: '#ef4444' },
            { label: 'Bills & Utilities', value: 520, color: '#8b5cf6' },
            { label: 'Others', value: 357, color: '#6b7280' }
        ]

        const total = data.reduce((sum, item) => sum + item.value, 0)
        const centerX = width / 2
        const centerY = height / 2
        const radius = Math.min(width, height) / 3

        // Clear canvas
        ctx.clearRect(0, 0, width, height)

        let currentAngle = -Math.PI / 2

        // Draw pie chart
        data.forEach((item) => {
            const sliceAngle = (item.value / total) * 2 * Math.PI

            ctx.beginPath()
            ctx.moveTo(centerX, centerY)
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle)
            ctx.closePath()
            ctx.fillStyle = item.color
            ctx.fill()
            ctx.strokeStyle = '#ffffff'
            ctx.lineWidth = 2
            ctx.stroke()

            currentAngle += sliceAngle
        })

        // Draw legend
        const legendX = 20
        const legendY = 20
        const legendSpacing = 25

        ctx.font = '12px sans-serif'
        ctx.textAlign = 'left'

        data.forEach((item, index) => {
            const y = legendY + index * legendSpacing

            // Draw color box
            ctx.fillStyle = item.color
            ctx.fillRect(legendX, y - 8, 15, 15)

            // Draw text
            ctx.fillStyle = '#374151'
            ctx.fillText(`${item.label}`, legendX + 20, y + 4)

            // Draw percentage
            const percentage = ((item.value / total) * 100).toFixed(1)
            ctx.fillStyle = '#6b7280'
            ctx.fillText(`${percentage}%`, legendX + 150, y + 4)
        })

    }, [])

    return (
        <div className="w-full">
            <canvas
                ref={canvasRef}
                className="w-full"
                style={{ maxHeight: '300px' }}
            />
        </div>
    )
}

export default CategoryPieChart
