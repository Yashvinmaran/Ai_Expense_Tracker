import { useEffect, useRef } from 'react'

const MonthlyLine = () => {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        const width = canvas.width = canvas.offsetWidth
        const height = canvas.height = 300

        const data = [
            { month: 'Jan', amount: 2100 },
            { month: 'Feb', amount: 2400 },
            { month: 'Mar', amount: 2200 },
            { month: 'Apr', amount: 2800 },
            { month: 'May', amount: 2650 },
            { month: 'Jun', amount: 2847 }
        ]

        const padding = 40
        const chartWidth = width - padding * 2
        const chartHeight = height - padding * 2

        // Clear canvas
        ctx.clearRect(0, 0, width, height)

        // Find max value for scaling
        const maxValue = Math.max(...data.map(d => d.amount))
        const minValue = Math.min(...data.map(d => d.amount))
        const valueRange = maxValue - minValue

        // Draw grid lines
        ctx.strokeStyle = '#e5e7eb'
        ctx.lineWidth = 1
        for (let i = 0; i <= 5; i++) {
            const y = padding + (chartHeight / 5) * i
            ctx.beginPath()
            ctx.moveTo(padding, y)
            ctx.lineTo(width - padding, y)
            ctx.stroke()
        }

        // Draw axes
        ctx.strokeStyle = '#374151'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(padding, padding)
        ctx.lineTo(padding, height - padding)
        ctx.lineTo(width - padding, height - padding)
        ctx.stroke()

        // Draw line chart
        ctx.strokeStyle = '#3b82f6'
        ctx.lineWidth = 3
        ctx.beginPath()

        data.forEach((point, index) => {
            const x = padding + (chartWidth / (data.length - 1)) * index
            const y = height - padding - ((point.amount - minValue) / valueRange) * chartHeight

            if (index === 0) {
                ctx.moveTo(x, y)
            } else {
                ctx.lineTo(x, y)
            }
        })

        ctx.stroke()

        // Draw points and labels
        ctx.fillStyle = '#3b82f6'
        ctx.font = '12px sans-serif'
        ctx.textAlign = 'center'

        data.forEach((point, index) => {
            const x = padding + (chartWidth / (data.length - 1)) * index
            const y = height - padding - ((point.amount - minValue) / valueRange) * chartHeight

            // Draw point
            ctx.beginPath()
            ctx.arc(x, y, 5, 0, 2 * Math.PI)
            ctx.fill()

            // Draw month label
            ctx.fillStyle = '#6b7280'
            ctx.fillText(point.month, x, height - padding + 20)

            // Draw amount label
            ctx.fillStyle = '#374151'
            ctx.font = '11px sans-serif'
            ctx.fillText(`$${point.amount}`, x, y - 15)
            ctx.font = '12px sans-serif'
            ctx.fillStyle = '#6b7280'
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

export default MonthlyLine
