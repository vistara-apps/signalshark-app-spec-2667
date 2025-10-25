import React from 'react'
import { Wallet, Bell, Settings, TrendingUp } from 'lucide-react'

function Header({ connectedWallet, onWalletConnect }) {
  const handleConnectWallet = () => {
    // Simulate wallet connection
    const mockAddress = 'CyuY...k9Z2'
    onWalletConnect(mockAddress)
  }

  return (
    <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-cyan-500" />
              <span className="text-xl font-bold text-text-primary">SignalShark</span>
            </div>
            <span className="text-xs px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded-full border border-cyan-500/30">
              BETA
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
              Dashboard
            </a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
              Leaderboard
            </a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
              Signals
            </a>
            <a href="#" className="text-text-secondary hover:text-text-primary transition-colors">
              Analytics
            </a>
          </nav>

          <div className="flex items-center space-x-3">
            <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded-lg transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            
            <button className="p-2 text-text-secondary hover:text-text-primary hover:bg-surface-hover rounded-lg transition-colors">
              <Settings className="h-5 w-5" />
            </button>

            {connectedWallet ? (
              <div className="flex items-center space-x-2 px-3 py-2 bg-primary/20 text-primary rounded-lg border border-primary/30">
                <Wallet className="h-4 w-4" />
                <span className="text-sm font-medium">{connectedWallet}</span>
              </div>
            ) : (
              <button 
                onClick={handleConnectWallet}
                className="btn-primary flex items-center space-x-2"
              >
                <Wallet className="h-4 w-4" />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header