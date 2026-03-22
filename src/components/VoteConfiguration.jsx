import React from 'react'
import { useElection } from '../context/ElectionContext.jsx'

function VoteConfiguration() {
  const { lastVote, candidates, cooldown, canVote } = useElection()
  const lastCandidate = candidates.find(c => c.id === lastVote)

  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`w-3 h-3 rounded-full ${canVote ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`}></div>
          <span className={`font-semibold ${canVote ? 'text-green-400' : 'text-yellow-400'}`}>
            {canVote ? 'Machine Ready' : 'Please Wait...'}
          </span>
        </div>
        
        {/* Cooldown Timer */}
        {!canVote && (
          <div className="flex items-center gap-2 bg-yellow-900/50 px-4 py-2 rounded-full border border-yellow-600">
            <span className="text-yellow-400 text-lg">⏱️</span>
            <span className="text-yellow-400 font-bold text-xl">{cooldown}s</span>
          </div>
        )}
      </div>

      {/* Last Vote Confirmation */}
      {lastCandidate && (
        <div className="mt-3 p-3 bg-green-900/50 rounded-lg border border-green-500 flex items-center gap-3">
          <span className="text-2xl">✅</span>
          <span className="text-green-400">
            Vote recorded for <strong className="text-white">{lastCandidate.name}</strong> {lastCandidate.symbol}
          </span>
        </div>
      )}

      {/* Next Voter Message */}
      {!canVote && (
        <div className="mt-3 p-3 bg-blue-900/50 rounded-lg border border-blue-500 flex items-center gap-3">
          <span className="text-2xl">👤</span>
          <span className="text-blue-400">
            Next voter please wait <strong className="text-white">{cooldown} seconds</strong>
          </span>
        </div>
      )}
    </div>
  )
}

export default VoteConfiguration