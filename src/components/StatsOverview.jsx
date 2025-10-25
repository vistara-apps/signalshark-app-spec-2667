import React from 'react'
import { TrendingUp, TrendingDown, Users, Zap } from 'lucide-react'

function StatsOverview({ stats }) {
  const statItems = [
    {
      label: 'Total Volume',
      value: `$${stats.totalVolume}M`,
      change: stats.volumeChange,
      icon: TrendingUp,
      positive: stats.volumeChange > 0
    },
    {
      label: 'Active Traders',
      value: stats.activeTraders.toLocaleString(),
      change: stats.traderChange,
      icon: Users,
      positive: stats.traderChange > 0
    },
    {
      label: 'Avg Win Rate',
      value: `${stats.avgWinRate}%`,
      change: stats.winRateChange,
      icon: Zap,
      positive: stats.winRateChange > 0
    },
    {
      label: 'Top Trader PnL',
      value: `+${stats.topTraderPnL}%`,
      change: stats.topPnLChange,
      icon: TrendingUp,
      positive: stats.topPnLChange > 0
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {statItems.map((item, index) => (
        <div key={index} className="stat-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-muted text-sm font-medium">{item.label}</p>
              <p className="text-2xl font-bold text-text-primary mt-1">{item.value}</p>
              <div className="flex items-center mt-2">
                {item.positive ? (
                  <TrendingUp className="h-4 w-4 text-success mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-danger mr-1" />
                )}
                <span className={`text-sm font-medium ${
                  item.positive ? 'text-success' : 'text-danger'
                }`}>
                  {item.positive ? '+' : ''}{item.change}%
                </span>
              </div>
            </div>
            <div className="p-3 bg-cyan-500/20 rounded-lg">
              <item.icon className="h-6 w-6 text-cyan-400" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatsOverview