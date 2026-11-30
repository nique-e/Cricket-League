
import { useState } from 'react'
import { Link } from 'react-router-dom'

function ManageTeams() {
  const [teamName, setTeamName] = useState('')
  const [captain, setCaptain] = useState('')
  const [city, setCity] = useState('')
  const [teams, setTeams] = useState([])

  const handleAddTeam = (e) => {
    e.preventDefault()

    const newTeam = {
      id: Date.now(),
      teamName,
      captain,
      city,
    }

    setTeams([...teams, newTeam])
    setTeamName('')
    setCaptain('')
    setCity('')
  }

  const handleDeleteTeam = (id) => {
    setTeams(teams.filter((team) => team.id !== id))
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
          <p className="text-green-600 font-semibold">TEAM MANAGEMENT</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">Manage Teams</h2>
          <p className="text-slate-500 mt-2">Add and manage your cricket teams.</p>
        </div>

        <form onSubmit={handleAddTeam} className="bg-white p-6 rounded-2xl shadow-sm grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block font-semibold mb-2">Team Name</label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Enter team name"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Captain Name</label>
            <input
              type="text"
              value={captain}
              onChange={(e) => setCaptain(e.target.value)}
              placeholder="Enter captain name"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">City / Village</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city or village"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div className="flex items-end">
            <button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg">
              + Add Team
            </button>
          </div>
        </form>

        <div className="mt-10">
          <h3 className="text-2xl font-bold text-slate-900 mb-5">
            Added Teams ({teams.length})
          </h3>

          {teams.length === 0 ? (
            <div className="bg-white p-8 rounded-xl text-center text-slate-500">
              No teams added yet. Add your first team above.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {teams.map((team) => (
                <div key={team.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h4 className="text-xl font-bold text-slate-900">{team.teamName}</h4>
                  <p className="text-slate-600 mt-3">Captain: {team.captain}</p>
                  <p className="text-slate-600 mt-1">Location: {team.city}</p>
                  <button
                    onClick={() => handleDeleteTeam(team.id)}
                    className="mt-5 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete Team
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default ManageTeams
