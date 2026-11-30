
import { useState } from 'react'
import { Link } from 'react-router-dom'

function ManageMatches() {
  const [team1, setTeam1] = useState('')
  const [team2, setTeam2] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [venue, setVenue] = useState('')
  const [overs, setOvers] = useState('20')
  const [matches, setMatches] = useState([])

  const handleAddMatch = (e) => {
    e.preventDefault()

    if (team1 === team2) {
      alert('Please select two different teams!')
      return
    }

    const newMatch = {
      id: Date.now(),
      team1,
      team2,
      date,
      time,
      venue,
      overs,
    }

    setMatches([...matches, newMatch])
    setTeam1('')
    setTeam2('')
    setDate('')
    setTime('')
    setVenue('')
    setOvers('20')
  }

  const handleDeleteMatch = (id) => {
    setMatches(matches.filter((match) => match.id !== id))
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
          <p className="text-green-600 font-semibold">MATCH MANAGEMENT</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">Manage Matches</h2>
          <p className="text-slate-500 mt-2">Schedule and manage your cricket matches.</p>
        </div>

        <form onSubmit={handleAddMatch} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block font-semibold mb-2">Team 1</label>
            <input
              type="text"
              value={team1}
              onChange={(e) => setTeam1(e.target.value)}
              placeholder="Enter first team"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Team 2</label>
            <input
              type="text"
              value={team2}
              onChange={(e) => setTeam2(e.target.value)}
              placeholder="Enter second team"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Match Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Match Time</label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Venue</label>
            <input
              type="text"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder="Enter ground name"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Overs Per Innings</label>
            <select
              value={overs}
              onChange={(e) => setOvers(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            >
              <option value="5">5 Overs</option>
              <option value="10">10 Overs</option>
              <option value="20">20 Overs</option>
              <option value="50">50 Overs</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg"
            >
              + Schedule Match
            </button>
          </div>
        </form>

        <div className="mt-10">
          <h3 className="text-2xl font-bold text-slate-900 mb-5">
            Scheduled Matches ({matches.length})
          </h3>

          {matches.length === 0 ? (
            <div className="bg-white p-8 rounded-xl text-center text-slate-500">
              No matches scheduled yet.
            </div>
          ) : (
            <div className="space-y-4">
              {matches.map((match) => (
                <div key={match.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h4 className="text-xl font-bold text-slate-900">
                    {match.team1} vs {match.team2}
                  </h4>
                  <p className="text-slate-600 mt-3">Date: {match.date}</p>
                  <p className="text-slate-600">Time: {match.time}</p>
                  <p className="text-slate-600">Venue: {match.venue}</p>
                  <p className="text-slate-600">Format: {match.overs} Overs</p>
                  <button
                    onClick={() => handleDeleteMatch(match.id)}
                    className="mt-5 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete Match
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

export default ManageMatches
