import React from 'react'
import { useElection } from '../context/ElectionContext.jsx'

function CandidateCard({ candidate }) {
  const { vote, lastVote, canVote } = useElection()
  const isJustVoted = lastVote === candidate.id

  const handleVote = () => {
    if (canVote) {
      vote(candidate.id)
    }
  }

  return (
    <div className={`flex items-center bg-gray-800 rounded-xl overflow-hidden transition-all duration-300 ${isJustVoted ? 'ring-4 ring-green-400 scale-[1.02]' : 'hover:bg-gray-750'}`}>
      
      {/* Candidate Info */}
      <div className="flex-1 flex items-center gap-4 p-4">
        
        {/* Serial Number */}
        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
          {candidate.id}
        </div>
        
        {/* Symbol */}
        <div className="w-16 h-16 bg-gray-700 rounded-xl flex items-center justify-center text-4xl">
          {candidate.symbol}
        </div>
        
        {/* Name & Party */}
        <div className="flex-1">
          <h3 className="text-white text-xl font-bold">{candidate.name}</h3>
          <p className="text-gray-400 text-sm">{candidate.party}</p>
        </div>
      </div>

      {/* Vote Button */}
      <button
        onClick={handleVote}
        disabled={!canVote}
        className={`h-full px-8 py-6 font-bold text-lg transition-all duration-200 ${
          isJustVoted 
            ? 'bg-green-500 text-white' 
            : !canVote
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-500 text-white'
        }`}
      >
        {isJustVoted ? '✓ VOTED' : 'VOTE'}
      </button>
    </div>
  )
}

export default CandidateCard