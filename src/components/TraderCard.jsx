import React from 'react'
import { Eye, EyeOff, Trophy, TrendingUp, Clock, Target } from 'lucide-react'

function TraderCard({ trader, rank, timeFilter, isWatched, onWatch, onUnwatch, connectedWallet }) {
  const pnlValue = trader.pnl[timeFilter]
  const isPositive = pnlValue > 0

  const getRankBadge = (rank) => {
    if (rank <= 3) {
      const colors = ['text-yellow-400', 'text-gray-300', 'text-orange-400']
      return (
        <div className={`flex items-center space-x-1 ${colors[rank - 1]}`}>
          <Trophy className="h-4 w-4" />
          <span className="font-bold">#{rank}</span>
        </div>
      )
    }
    return <span className="text-text-muted font-medium">#{rank}</span>
  }

  return (
    <div className="card p-4 hover:scale-[1.02] transition-transform">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex flex-col items-center">
            {getRankBadge(rank)}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-text-primary">
                {trader.address}
              </span>
              {trader.nickname && (
                <span className="text-xs px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded-full">
                  {trader.nickname}
                </span>
              )}
            </div>
            
            <div className="flex items-center space-x-4 mt-2 text-sm">
              <div className="flex items-center space-x-1">
                <TrendingUp className="h-3 w-3 text-text-muted" />
                <span className="text-text-muted">PnL:</span>
                <span className={`font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
                  {isPositive ? '+' : ''}{pnlValue.toFixed(1)}%
                </span>
              </div>
              
              <div className="flex items-center space-x-1">
                <Target className="h-3 w-3 text-text-muted" />
                <span className="text-text-muted">Win Rate:</span>
                <span className="text-text-primary font-medium">{trader.winRate}%</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <Clock className="h-3 w-3 text-text-muted" />
                <span className="text-text-muted">Trades:</span>
                <span className="text-text-primary font-medium">{trader.totalTrades}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <div className="text-right">
            <div className={`text-lg font-bold ${isPositive ? 'text-success' : 'text-danger'}`}>
              {isPositive ? '+' : ''}{pnlValue.toFixed(1)}%
            </div>
            <div className="text-xs text-text-muted">
              {timeFilter}
            </div>
          </div>
          
          {connectedWallet && (
            <button
              onClick={isWatched ? onUnwatch : onWatch}
              className={`p-2 rounded-lg transition-colors ${
                isWatched 
                  ? 'bg-primary/20 text-primary hover:bg-primary/30' 
                  : 'bg-surface-hover text-text-muted hover:text-text-primary'
              }`}
            >
              {isWatched ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>

      {trader.lastTrade && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center justify-between text-xs">
            <span className="text-text-muted">Last trade:</span>
            <div className="flex items-center space-x-2">
              <span className="text-text-primary">{trader.lastTrade.token}</span>
              <span className={`px-2 py-1 rounded-full ${
                trader.lastTrade.type === 'BUY' 
                  ? 'bg-success-bg text-success' 
                  : 'bg-danger-bg text-danger'
              }`}>
                {trader.lastTrade.type}
              </span>
              <span className="text-text-muted">{trader.lastTrade.timeAgo}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TraderCard