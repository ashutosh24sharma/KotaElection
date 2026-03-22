import React from 'react'
import CandidateCard from '../components/CandidateCard.jsx'
import { useElection } from '../context/ElectionContext.jsx'

function CandidateGrid() {
  const { candidates } = useElection()

  return (
    <div className="space-y-4">
      {candidates.map(candidate => (
        <CandidateCard key={candidate.id} candidate={candidate} />
      ))}
    </div>
  )
}

export default CandidateGrid