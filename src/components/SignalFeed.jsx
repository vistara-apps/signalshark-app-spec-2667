import React from 'react'
import SignalCard from './SignalCard'
import { Activity } from 'lucide-react'

function SignalFeed({ signals, watchedTraders }) {
  const filteredSignals = signals.filter(signal => 
    watchedTraders.length === 0 || watchedTraders.includes(signal.traderId)
  )

  return (
    <div className="card p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Activity className="h-5 w-5 text-cyan-500" />
        <h3 className="text-lg font-semibold text-text-primary">Live Signals</h3>
        <div className="animate-pulse w-2 h-2 bg-success rounded-full"></div>
      </div>

      {filteredSignals.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-text-muted">
            {watchedTraders.length === 0 
              ? 'Follow traders to see their signals here'
              : 'No recent signals from watched traders'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {filteredSignals.slice(0, 10).map((signal) => (
            <SignalCard key={signal.id} signal={signal} />
          ))}
        </div>
      )}
    </div>
  )
}

export default SignalFeed