
import { useState } from 'react'
import { Link } from 'react-router-dom'

function ManagePlayers() {
  const [name, setName] = useState('')
  const [team, setTeam] = useState('')
  const [role, setRole] = useState('')
  const [jersey, setJersey] = useState('')
  const [players, setPlayers] = useState([])

  const handleAddPlayer = (e) => {
    e.preventDefault()

    const newPlayer = {
      id: Date.now(),
      name,
      team,
      role,
      jersey,
    }

    setPlayers([...players, newPlayer])
    setName('')
    setTeam('')
    setRole('')
    setJersey('')
  }

  const handleDeletePlayer = (id) => {
    setPlayers(players.filter((player) => player.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-slate-950 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          <span className="text-green-400">LEAGUE</span> CRICKET
        </h1>
        <Link to="/organizer-dashboard" className="text-sm hover:text-green-400">
          Back to Dashboard
        </Link>
      </nav>

      <main className="max-w-5xl mx-auto px-5 py-10">
        <div className="mb-8">
          <p className="text-green-600 font-semibold">PLAYER MANAGEMENT</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">Manage Players</h2>
          <p className="text-slate-500 mt-2">Add and manage tournament players.</p>
        </div>

        <form onSubmit={handleAddPlayer} className="bg-white p-6 rounded-2xl shadow-sm grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block font-semibold mb-2">Player Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter player name"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Team Name</label>
            <input
              type="text"
              value={team}
              onChange={(e) => setTeam(e.target.value)}
              placeholder="Enter team name"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Player Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            >
              <option value="">Select Role</option>
              <option value="Batsman">Batsman</option>
              <option value="Bowler">Bowler</option>
              <option value="All-Rounder">All-Rounder</option>
              <option value="Wicket-Keeper">Wicket-Keeper</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Jersey Number</label>
            <input
              type="number"
              value={jersey}
              onChange={(e) => setJersey(e.target.value)}
              placeholder="Enter jersey number"
              min="1"
              max="99"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg"
            >
              + Add Player
            </button>
          </div>
        </form>

        <div className="mt-10">
          <h3 className="text-2xl font-bold text-slate-900 mb-5">
            Added Players ({players.length})
          </h3>

          {players.length === 0 ? (
            <div className="bg-white p-8 rounded-xl text-center text-slate-500">
              No players added yet. Add your first player above.
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-200">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Team</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Jersey</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {players.map((player) => (
                    <tr key={player.id} className="border-t border-slate-200">
                      <td className="p-4 font-semibold">{player.name}</td>
                      <td className="p-4">{player.team}</td>
                      <td className="p-4">{player.role}</td>
                      <td className="p-4">{player.jersey}</td>
                      <td className="p-4">
                        <button
                          onClick={() => handleDeletePlayer(player.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default ManagePlayers
