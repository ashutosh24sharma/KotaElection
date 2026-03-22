import React from 'react'

function ProgressBar({ percentage }) {
  return (
    <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500 rounded-full"
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}

export default ProgressBar