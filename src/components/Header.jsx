import React from 'react'

function Header() {
  return (
    <header className="bg-gradient-to-r from-orange-500 via-white to-green-500 p-1">
      <div className="bg-blue-900 text-white text-center py-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-wide">
          🗳️ KOTA ELECTION 2026
        </h1>
        <p className="text-blue-200 mt-1">Electronic Voting Machine</p>
      </div>
    </header>
  )
}

export default Header