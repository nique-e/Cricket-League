
import { useState } from 'react'
import { Link } from 'react-router-dom'

function CreateTournament() {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [format, setFormat] = useState('')
  const [overs, setOvers] = useState('20')
  const [startDate, setStartDate] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const tournament = {
      name,
      category,
      format,
      overs: format === 'Limited Overs' ? overs : 'N/A',
      startDate,
      description,
    }

    console.log('Tournament Details:', tournament)
    alert('Tournament form submitted successfully!')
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

      <main className="max-w-3xl mx-auto px-5 py-10">
        <div className="mb-8">
          <p className="text-green-600 font-semibold">TOURNAMENT MANAGEMENT</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">
            Create Tournament
          </h2>
          <p className="text-slate-500 mt-2">
            Enter the details of your cricket tournament.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm space-y-5">
          <div>
            <label className="block font-semibold mb-2">Tournament Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Village Premier League"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Tournament Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            >
              <option value="">Select Category</option>
              <option value="Village">Village</option>
              <option value="School">School</option>
              <option value="College">College</option>
              <option value="Academy">Academy</option>
              <option value="City">City</option>
              <option value="Corporate">Corporate</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Match Format</label>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            >
              <option value="">Select Format</option>
              <option value="Limited Overs">Limited Overs</option>
              <option value="Test">Test</option>
            </select>
          </div>

          {format === 'Limited Overs' && (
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
          )}

          <div>
            <label className="block font-semibold mb-2">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter tournament details..."
              rows="4"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg"
          >
            Create Tournament
          </button>
        </form>
      </main>
    </div>
  )
}

export default CreateTournament
