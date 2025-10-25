import React from 'react'
import { BarChart3, TrendingUp } from 'lucide-react'

function ChartWidget({ title, data, type = 'line' }) {
  const renderSimpleChart = () => {
    if (type === 'bar') {
      return (
        <div className="flex items-end space-x-1 h-32">
          {data.slice(-20).map((value, index) => (
            <div
              key={index}
              className="bg-gradient-to-t from-cyan-500 to-cyan-400 rounded-t-sm flex-1 opacity-80"
              style={{ height: `${(value / Math.max(...data)) * 100}%` }}
            />
          ))}
        </div>
      )
    }

    // Simple line chart representation
    return (
      <div className="relative h-32">
        <svg className="w-full h-full" viewBox="0 0 400 128">
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgb(34, 211, 238)" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="rgb(34, 211, 238)" stopOpacity="0.05"/>
            </linearGradient>
          </defs>
          
          {/* Generate path for line chart */}
          <path
            d={`M 0,${128 - (data[0] / Math.max(...data)) * 128} ${data.map((value, index) => 
              `L ${(index / (data.length - 1)) * 400},${128 - (value / Math.max(...data)) * 128}`
            ).join(' ')}`}
            fill="none"
            stroke="rgb(34, 211, 238)"
            strokeWidth="2"
            className="drop-shadow-sm"
          />
          
          {/* Area under the curve */}
          <path
            d={`M 0,128 L 0,${128 - (data[0] / Math.max(...data)) * 128} ${data.map((value, index) => 
              `L ${(index / (data.length - 1)) * 400},${128 - (value / Math.max(...data)) * 128}`
            ).join(' ')} L 400,128 Z`}
            fill="url(#gradient)"
          />
        </svg>
      </div>
    )
  }

  const currentValue = data[data.length - 1]
  const previousValue = data[data.length - 2]
  const change = ((currentValue - previousValue) / previousValue) * 100

  return (
    <div className="chart-container p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          {type === 'bar' ? (
            <BarChart3 className="h-5 w-5 text-cyan-500" />
          ) : (
            <TrendingUp className="h-5 w-5 text-cyan-500" />
          )}
          <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        </div>
        
        <div className="text-right">
          <div className="text-xl font-bold text-text-primary">
            ${currentValue.toLocaleString()}
          </div>
          <div className={`text-sm font-medium ${change >= 0 ? 'text-success' : 'text-danger'}`}>
            {change >= 0 ? '+' : ''}{change.toFixed(1)}%
          </div>
        </div>
      </div>

      {renderSimpleChart()}

      <div className="mt-4 flex items-center justify-between text-xs text-text-muted">
        <span>24h ago</span>
        <span>Now</span>
      </div>
    </div>
  )
}

export default ChartWidget