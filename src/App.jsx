import React, { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import CandidateGrid from './components/CandidateGrid.jsx'
import ResultsBoard from './components/ResultsBoard.jsx'
import AdminPanel from './components/AdminPanel.jsx'
import VoteConfiguration from './components/VoteConfiguration.jsx'

function App() {
  const [view, setView] = useState('vote') // 'vote' | 'results' | 'admin'

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      <main className="max-w-4xl mx-auto p-4">
        
        {/* Navigation */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setView('vote')}
            className={`flex-1 py-3 rounded-xl font-bold text-lg transition-all ${
              view === 'vote' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            🗳️ VOTE
          </button>
          <button
            onClick={() => setView('results')}
            className={`flex-1 py-3 rounded-xl font-bold text-lg transition-all ${
              view === 'results' 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            📊 RESULTS
          </button>
          <button
            onClick={() => setView('admin')}
            className={`flex-1 py-3 rounded-xl font-bold text-lg transition-all ${
              view === 'admin' 
                ? 'bg-red-600 text-white' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            🔐 ADMIN
          </button>
        </div>

        {/* Voting View */}
        {view === 'vote' && (
          <div className="space-y-4">
            <VoteConfiguration />
            
            <div className="bg-gray-800 rounded-xl p-4">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-white">Select Candidate & Press VOTE</h2>
              </div>
              <CandidateGrid />
            </div>

            <div className="bg-yellow-900/50 border border-yellow-600 rounded-xl p-4">
              <p className="text-yellow-400 text-center">
                ℹ️ Press <strong>VOTE</strong> button next to your preferred candidate
              </p>
            </div>
          </div>
        )}

        {/* Results View */}
        {view === 'results' && <ResultsBoard />}

        {/* Admin View */}
        {view === 'admin' && <AdminPanel />}

        {/* Footer */}
        <footer className="mt-8 text-center text-gray-500 text-sm">
          <p>© 2026 KOTA ELECTION | Electronic Voting System</p>
        </footer>
      </main>
    </div>
  )
}

export default App