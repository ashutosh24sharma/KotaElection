import React, { createContext, useContext, useState, useEffect } from 'react'
import { saveVotes, loadVotes, clearVotes } from '../services/storageServices.jsx'

const ElectionContext = createContext()

const initialCandidates = [
  { id: 1, name: 'Ramesh Kumar', party: 'Kota Vikas Dal', symbol: '🌾', votes: 0 },
  { id: 2, name: 'Sunita Devi', party: 'Jan Seva Party', symbol: '🌻', votes: 0 },
  { id: 3, name: 'Mohan Singh', party: 'Kisan Morcha', symbol: '🚜', votes: 0 },
  { id: 4, name: 'Priya Sharma', party: 'Yuva Shakti', symbol: '⭐', votes: 0 },
  { id: 5, name: 'Vijay Patel', party: 'Samaj Sewa Dal', symbol: '🤝', votes: 0 },
  { id: 6, name: 'Lakshmi Rani', party: 'Mahila Morcha', symbol: '🪷', votes: 0 },
]

export function ElectionProvider({ children }) {
  const [candidates, setCandidates] = useState(() => {
    const saved = loadVotes()
    if (saved) {
      return initialCandidates.map(c => ({ ...c, votes: saved[c.id] || 0 }))
    }
    return initialCandidates
  })

  const [lastVote, setLastVote] = useState(null)
  const [cooldown, setCooldown] = useState(0) // Cooldown timer in seconds
  const [canVote, setCanVote] = useState(true)

  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0)

  useEffect(() => {
    const votesObj = {}
    candidates.forEach(c => { votesObj[c.id] = c.votes })
    saveVotes(votesObj)
  }, [candidates])

  // Cooldown timer effect
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => {
        setCooldown(cooldown - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      setCanVote(true)
    }
  }, [cooldown])

  // Vote for a candidate
  const vote = (id) => {
    if (!canVote) return false

    setCandidates(prev => prev.map(c => 
      c.id === id ? { ...c, votes: c.votes + 1 } : c
    ))
    setLastVote(id)
    setCanVote(false)
    setCooldown(5) // 5 second cooldown

    // Clear last vote indicator after cooldown ends
    setTimeout(() => setLastVote(null), 5000)
    
    return true
  }

  // Reset all votes
  const resetVotes = () => {
    setCandidates(initialCandidates)
    clearVotes()
    setLastVote(null)
    setCooldown(0)
    setCanVote(true)
  }

  return (
    <ElectionContext.Provider value={{ 
      candidates, 
      totalVotes, 
      lastVote, 
      cooldown, 
      canVote, 
      vote, 
      resetVotes 
    }}>
      {children}
    </ElectionContext.Provider>
  )
}

export function useElection() {
  return useContext(ElectionContext)
}