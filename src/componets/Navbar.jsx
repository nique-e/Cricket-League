
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="w-full bg-slate-950 text-white px-5 md:px-10 py-4">

      <div className="flex items-center justify-between">

        {/* Logo */}
        <div className="text-xl md:text-2xl font-bold">
          <span className="text-green-400">LEAGUE</span> CRICKET
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-7">
          <a href="#" className="text-green-400">Home</a>
          <a href="#matches" className="hover:text-green-400">Live Matches</a>
          <a href="#tournaments" className="hover:text-green-400">Tournaments</a>
          <a href="#points" className="hover:text-green-400">Points Table</a>
          <a href="#teams" className="hover:text-green-400">Teams</a>
        </div>

        {/* Desktop Login */}
                <Link
          to="/login"
          className="hidden lg:block bg-green-500 hover:bg-green-600 px-5 py-2 rounded-lg font-semibold"
        >
          Login
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-3xl text-white"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden flex flex-col gap-5 mt-5 pb-3 border-t border-slate-700 pt-5">

          <a href="#" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#matches" onClick={() => setMenuOpen(false)}>Live Matches</a>
          <a href="#tournaments" onClick={() => setMenuOpen(false)}>Tournaments</a>
          <a href="#points" onClick={() => setMenuOpen(false)}>Points Table</a>
          <a href="#teams" onClick={() => setMenuOpen(false)}>Teams</a>

                  <Link
          to="/login"
          onClick={() => setMenuOpen(false)}
          className="bg-green-500 px-5 py-2 rounded-lg font-semibold w-full text-center"
        >
          Login
        </Link>

        </div>
      )}

    </nav>
  )
}

export default Navbar
