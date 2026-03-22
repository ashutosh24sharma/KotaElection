import React, { useState } from 'react'
import { useElection } from '../context/ElectionContext.jsx'
import ResultsBoard from './ResultsBoard.jsx'

function AdminPanel() {
  const { candidates, totalVotes, resetVotes } = useElection()
  const [showConfirm, setShowConfirm] = useState(false)

  const handleReset = () => {
    resetVotes()
    setShowConfirm(false)
  }

  return (
    <div className="space-y-6">
      
      {/* Admin Header */}
      <div className="bg-red-900 rounded-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🔐</span>
          <div>
            <h2 className="text-white font-bold text-xl">Admin Panel</h2>
            <p className="text-red-300 text-sm">Election Control Center</p>
          </div>
        </div>
        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
          ADMIN ONLY
        </span>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-800 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-blue-400">{totalVotes}</p>
          <p className="text-gray-400 text-sm">Total Votes</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-purple-400">{candidates.length}</p>
          <p className="text-gray-400 text-sm">Candidates</p>
        </div>
        <div className="bg-gray-800 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-green-400">{Math.max(...candidates.map(c => c.votes))}</p>
          <p className="text-gray-400 text-sm">Highest</p>
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={() => setShowConfirm(true)}
        className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-bold text-lg rounded-xl transition-all"
      >
        🗑️ RESET ALL VOTES
      </button>

      {/* Results */}
      <ResultsBoard />

      {/* Votes Table */}
      <div className="bg-gray-800 rounded-xl overflow-hidden">
        <div className="bg-gray-700 p-4">
          <h3 className="text-white font-bold">📋 Detailed Results</h3>
        </div>
        <table className="w-full">
          <thead className="bg-gray-700/50">
            <tr>
              <th className="p-3 text-left text-gray-300">S.No</th>
              <th className="p-3 text-left text-gray-300">Candidate</th>
              <th className="p-3 text-center text-gray-300">Symbol</th>
              <th className="p-3 text-center text-gray-300">Votes</th>
              <th className="p-3 text-center text-gray-300">%</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map(c => (
              <tr key={c.id} className="border-t border-gray-700">
                <td className="p-3 text-gray-400">{c.id}</td>
                <td className="p-3 text-white font-medium">{c.name}</td>
                <td className="p-3 text-center text-2xl">{c.symbol}</td>
                <td className="p-3 text-center text-green-400 font-bold">{c.votes}</td>
                <td className="p-3 text-center text-gray-400">
                  {totalVotes > 0 ? ((c.votes / totalVotes) * 100).toFixed(1) : 0}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Confirm Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-2xl p-6 max-w-sm w-full text-center">
            <div className="text-6xl mb-4">⚠️</div>
            <h3 className="text-2xl font-bold text-white mb-2">Reset All Votes?</h3>
            <p className="text-gray-400 mb-6">This will delete all {totalVotes} votes!</p>
            <div className="flex gap-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-3 bg-gray-600 hover:bg-gray-500 text-white font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleReset}
                className="flex-1 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPanel