import React, { useState } from 'react'
import TraderCard from './TraderCard'
import { Search, Filter } from 'lucide-react'

function TraderLeaderboard({ traders, watchedTraders, onTraderWatch, onTraderUnwatch, connectedWallet }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [timeFilter, setTimeFilter] = useState('7d')
  const [sortBy, setSortBy] = useState('pnl')

  const filteredTraders = traders
    .filter(trader => 
      trader.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trader.nickname?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'pnl':
          return b.pnl[timeFilter] - a.pnl[timeFilter]
        case 'winRate':
          return b.winRate - a.winRate
        case 'trades':
          return b.totalTrades - a.totalTrades
        default:
          return 0
      }
    })

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Top Traders</h2>
          <p className="text-text-muted text-sm mt-1">
            {connectedWallet ? 'Real-time leaderboard' : 'Connect wallet for full access'}
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <select 
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="7d">7 Days</option>
            <option value="30d">30 Days</option>
            <option value="90d">90 Days</option>
          </select>
          
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="pnl">PnL</option>
            <option value="winRate">Win Rate</option>
            <option value="trades">Total Trades</option>
          </select>
        </div>
      </div>

      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search traders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {filteredTraders.slice(0, connectedWallet ? 100 : 10).map((trader, index) => (
          <TraderCard
            key={trader.id}
            trader={trader}
            rank={index + 1}
            timeFilter={timeFilter}
            isWatched={watchedTraders.includes(trader.id)}
            onWatch={() => onTraderWatch(trader.id)}
            onUnwatch={() => onTraderUnwatch(trader.id)}
            connectedWallet={connectedWallet}
          />
        ))}
      </div>

      {!connectedWallet && (
        <div className="mt-4 p-4 bg-warning-bg border border-warning/30 rounded-lg text-center">
          <p className="text-warning text-sm">
            Connect your wallet to see all 100 traders and real-time data
          </p>
        </div>
      )}
    </div>
  )
}

export default TraderLeaderboard