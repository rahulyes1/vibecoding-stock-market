import { useState } from 'react'
import Ticker from './components/Ticker/Ticker'
import Portfolio from './components/Portfolio/Portfolio'
import Sentiment from './components/Sentiment/Sentiment'
import ChatBot from './components/ChatBot/ChatBot'
import Navigation from './components/Navigation/Navigation'

function App() {
  const [activeTab, setActiveTab] = useState('ticker')

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="container mx-auto px-4 py-8">
          {activeTab === 'ticker' && <Ticker />}
          {activeTab === 'portfolio' && <Portfolio />}
          {activeTab === 'sentiment' && <Sentiment />}
          {activeTab === 'chat' && <ChatBot />}
        </main>
      </div>
    </div>
  )
}

export default App
