import React, { useState, useEffect } from 'react'
import Header from './Header'
import StatsOverview from './StatsOverview'
import TraderLeaderboard from './TraderLeaderboard'
import SignalFeed from './SignalFeed'
import ChartWidget from './ChartWidget'
import { generateMockData } from '../utils/mockData'

function Dashboard() {
  const [data, setData] = useState(null)
  const [connectedWallet, setConnectedWallet] = useState(null)
  const [watchedTraders, setWatchedTraders] = useState([])

  useEffect(() => {
    // Initialize with mock data
    setData(generateMockData())
    
    // Simulate real-time updates every 60 seconds
    const interval = setInterval(() => {
      setData(generateMockData())
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  const handleWalletConnect = (walletAddress) => {
    setConnectedWallet(walletAddress)
  }

  const handleTraderWatch = (traderId) => {
    if (!watchedTraders.includes(traderId)) {
      setWatchedTraders([...watchedTraders, traderId])
    }
  }

  const handleTraderUnwatch = (traderId) => {
    setWatchedTraders(watchedTraders.filter(id => id !== traderId))
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-cyan-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        connectedWallet={connectedWallet}
        onWalletConnect={handleWalletConnect}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsOverview stats={data.stats} />
        
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TraderLeaderboard 
              traders={data.traders}
              watchedTraders={watchedTraders}
              onTraderWatch={handleTraderWatch}
              onTraderUnwatch={handleTraderUnwatch}
              connectedWallet={connectedWallet}
            />
          </div>
          
          <div className="space-y-6">
            <ChartWidget 
              title="Market Overview"
              data={data.marketData}
              type="line"
            />
            
            <SignalFeed 
              signals={data.signals}
              watchedTraders={watchedTraders}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard