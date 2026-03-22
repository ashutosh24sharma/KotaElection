import React from 'react'
import ProgressBar from '../components/ProgressBar.jsx'
import { useElection } from '../context/ElectionContext.jsx'

function ResultsBoard() {
  const { candidates, totalVotes } = useElection()
  const sorted = [...candidates].sort((a, b) => b.votes - a.votes)
  const winner = sorted[0]

  return (
    <div className="space-y-6">
      
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-600 rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-white">{totalVotes}</p>
          <p className="text-blue-200">Total Votes</p>
        </div>
        <div className="bg-green-600 rounded-xl p-6 text-center">
          <p className="text-4xl font-bold text-white">{candidates.length}</p>
          <p className="text-green-200">Candidates</p>
        </div>
      </div>

      {/* Winner */}
      {totalVotes > 0 && (
        <div className="bg-gradient-to-r from-yellow-500 to-amber-500 rounded-xl p-6 text-center">
          <p className="text-yellow-900 font-semibold">🏆 LEADING</p>
          <div className="flex items-center justify-center gap-4 mt-2">
            <span className="text-5xl">{winner.symbol}</span>
            <div className="text-left">
              <p className="text-2xl font-bold text-white">{winner.name}</p>
              <p className="text-yellow-100">{winner.votes} votes</p>
            </div>
          </div>
        </div>
      )}

      {/* Results List */}
      <div className="bg-gray-800 rounded-xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">📊 Results</h3>
        <div className="space-y-4">
          {sorted.map((c, i) => {
            const pct = totalVotes > 0 ? (c.votes / totalVotes) * 100 : 0
            return (
              <div key={c.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${i === 0 ? 'bg-yellow-500' : i === 1 ? 'bg-gray-400' : i === 2 ? 'bg-orange-600' : 'bg-gray-600'}`}>
                      {i + 1}
                    </span>
                    <span className="text-2xl">{c.symbol}</span>
                    <span className="text-white font-medium">{c.name}</span>
                    {i === 0 && totalVotes > 0 && <span className="text-yellow-400">👑</span>}
                  </div>
                  <div className="text-right">
                    <span className="text-white font-bold">{c.votes}</span>
                    <span className="text-gray-400 text-sm ml-2">({pct.toFixed(1)}%)</span>
                  </div>
                </div>
                <ProgressBar percentage={pct} />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ResultsBoard