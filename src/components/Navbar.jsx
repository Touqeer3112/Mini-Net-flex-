import React, { useState } from 'react'

const Navbar = ({ onSearch }) => {
  const [q, setQ] = useState('')

  return (
    <nav className="navbar">
      <div className="logo">NetFlex</div>
      <form onSubmit={e => { e.preventDefault(); onSearch(q) }}>
        <input
          placeholder="Search for movies..."
          value={q} onChange={e => setQ(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </nav>
  )
}

export default Navbar
