import React from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/analysis', label: 'Analyze' },
  { to: '/history', label: 'History' },
  { to: '/emergency', label: 'Emergency' },
  { to: '/settings', label: 'Settings' },
]

export default function Navbar() {
  return (
    <header className="border-b border-cyan-400/10 bg-navy-800/80 backdrop-blur sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="text-cyan-400 text-2xl">◎</span>
          <span>
            Blind<span className="text-cyan-400">Sight</span> AI
          </span>
        </NavLink>
        <ul className="flex gap-2 sm:gap-4 text-sm sm:text-base">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg font-medium transition ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'text-gray-300 hover:text-cyan-400 hover:bg-white/5'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
