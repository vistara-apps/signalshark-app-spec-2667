import React from 'react'
import { TrendingUp, TrendingDown, Clock, DollarSign } from 'lucide-react'

function SignalCard({ signal }) {
  const isPositive = signal.currentPnL > 0
  const isActive = signal.status === 'ACTIVE'

  const getStatusBadge = () => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium"
    
    switch (signal.status) {
      case 'ACTIVE':
        return `${baseClasses} bg-warning-bg text-warning`
      case 'WIN':
        return `${baseClasses} bg-success-bg text-success`
      case 'LOSS':
        return `${baseClasses} bg-danger-bg text-danger`
      default:
        return `${baseClasses} bg-surface text-text-muted`
    }
  }

  return (
    <div className="p-3 bg-surface/50 border border-border rounded-lg hover:bg-surface transition-colors">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <span className="font-mono text-sm text-text-primary">{signal.traderAddress}</span>
          <div className={getStatusBadge()}>
            {signal.status}
          </div>
        </div>
        <span className="text-xs text-text-muted">{signal.timeAgo}</span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            {signal.type === 'BUY' ? (
              <TrendingUp className="h-4 w-4 text-success" />
            ) : (
              <TrendingDown className="h-4 w-4 text-danger" />
            )}
            <span className="font-medium text-text-primary">{signal.token}</span>
          </div>
          
          <div className="flex items-center space-x-1 text-sm">
            <DollarSign className="h-3 w-3 text-text-muted" />
            <span className="text-text-muted">{signal.amount} SOL</span>
          </div>
        </div>

        {isActive && (
          <div className={`text-sm font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
            {isPositive ? '+' : ''}{signal.currentPnL.toFixed(1)}%
          </div>
        )}
      </div>

      {signal.note && (
        <p className="text-xs text-text-muted mt-2 italic">"{signal.note}"</p>
      )}
    </div>
  )
}

export default SignalCard