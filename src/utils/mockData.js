// Generate realistic mock data for the dashboard
export function generateMockData() {
  const tokens = ['$BONK', '$WIF', '$PEPE', '$DOGE', '$SHIB', '$FLOKI', '$MEME', '$WOJAK']
  const traderNicknames = ['MemeKing', 'SolanaWhale', 'DegenerateApe', 'DiamondHands', 'PumpHunter']
  
  // Generate mock traders
  const traders = Array.from({ length: 50 }, (_, i) => {
    const baseAddress = `${Math.random().toString(36).substring(2, 6)}...${Math.random().toString(36).substring(2, 6)}`
    const pnl7d = (Math.random() - 0.3) * 200 // Slightly negative bias for realism
    const pnl30d = (Math.random() - 0.2) * 400
    const pnl90d = (Math.random() - 0.1) * 600
    
    return {
      id: `trader-${i}`,
      address: baseAddress,
      nickname: Math.random() > 0.7 ? traderNicknames[Math.floor(Math.random() * traderNicknames.length)] : null,
      pnl: {
        '7d': pnl7d,
        '30d': pnl30d,
        '90d': pnl90d
      },
      winRate: Math.floor(Math.random() * 40 + 45), // 45-85%
      totalTrades: Math.floor(Math.random() * 200 + 50),
      avgHoldTime: Math.floor(Math.random() * 48 + 2), // 2-50 hours
      followerCount: Math.floor(Math.random() * 1000),
      lastTrade: Math.random() > 0.3 ? {
        token: tokens[Math.floor(Math.random() * tokens.length)],
        type: Math.random() > 0.6 ? 'BUY' : 'SELL',
        timeAgo: `${Math.floor(Math.random() * 120 + 1)}m ago`
      } : null
    }
  })

  // Generate mock signals
  const signals = Array.from({ length: 30 }, (_, i) => {
    const trader = traders[Math.floor(Math.random() * traders.length)]
    const statuses = ['ACTIVE', 'WIN', 'LOSS']
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    
    return {
      id: `signal-${i}`,
      traderId: trader.id,
      traderAddress: trader.address,
      token: tokens[Math.floor(Math.random() * tokens.length)],
      type: Math.random() > 0.7 ? 'SELL' : 'BUY',
      amount: (Math.random() * 10 + 0.5).toFixed(1),
      currentPnL: status === 'ACTIVE' ? (Math.random() - 0.4) * 50 : 0,
      status: status,
      timeAgo: `${Math.floor(Math.random() * 60 + 1)}m ago`,
      note: Math.random() > 0.8 ? 'Looking bullish, strong community' : null
    }
  })

  // Generate mock market data
  const generatePriceData = (basePrice, volatility = 0.1) => {
    const data = []
    let price = basePrice
    for (let i = 0; i < 50; i++) {
      price += (Math.random() - 0.5) * price * volatility
      data.push(Math.max(price, basePrice * 0.5)) // Prevent going too low
    }
    return data
  }

  const stats = {
    totalVolume: (Math.random() * 500 + 200).toFixed(1),
    volumeChange: (Math.random() - 0.3) * 20,
    activeTraders: Math.floor(Math.random() * 5000 + 2000),
    traderChange: (Math.random() - 0.2) * 15,
    avgWinRate: Math.floor(Math.random() * 15 + 60),
    winRateChange: (Math.random() - 0.4) * 10,
    topTraderPnL: Math.floor(Math.random() * 300 + 100),
    topPnLChange: (Math.random() - 0.3) * 25
  }

  return {
    traders: traders.sort((a, b) => b.pnl['7d'] - a.pnl['7d']),
    signals: signals.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)),
    marketData: generatePriceData(45000, 0.05),
    volumeData: generatePriceData(250, 0.15),
    stats
  }
}