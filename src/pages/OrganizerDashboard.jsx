
import { Link } from 'react-router-dom'

function OrganizerDashboard() {
  const stats = [
    { title: 'Total Tournaments', value: '04', icon: '🏆', color: 'bg-blue-100 text-blue-600' },
    { title: 'Total Teams', value: '16', icon: '👥', color: 'bg-green-100 text-green-600' },
    { title: 'Total Players', value: '192', icon: '🏏', color: 'bg-purple-100 text-purple-600' },
    { title: 'Matches Played', value: '28', icon: '📊', color: 'bg-orange-100 text-orange-600' },
  ]

  const actions = [
    { title: 'Create Tournament', description: 'Create and manage your cricket tournaments.', icon: '🏆' },
    { title: 'Manage Teams', description: 'Add, edit and manage your teams.', icon: '👥' },
    { title: 'Manage Players', description: 'Add players and update their details.', icon: '🏏' },
    { title: 'Manage Matches', description: 'Create fixtures and update match schedules.', icon: '📅' },
    { title: 'Live Scoring', description: 'Update ball-by-ball scores during live matches.', icon: '🏏' },
  ]

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-slate-950 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          <span className="text-green-400">LEAGUE</span> CRICKET
        </h1>

        <Link to="/" className="text-sm hover:text-green-400">
          Back to Home
        </Link>
      </nav>

      <main className="max-w-7xl mx-auto px-5 py-10">

        {/* Welcome */}
        <div className="mb-10">
          <p className="text-green-600 font-semibold">ORGANIZER PANEL</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">
            Welcome, Organizer!
          </h2>
          <p className="text-slate-500 mt-2">
            Manage your cricket league from one place.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-slate-500 text-sm">{item.title}</p>
                  <h3 className="text-3xl font-bold mt-2">{item.value}</h3>
                </div>

                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${item.color}`}>
                  {item.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <h2 className="text-2xl font-bold text-slate-900 mb-5">
          Manage Your League
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {actions.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">

              <div className="text-3xl mb-4">{item.icon}</div>

              <h3 className="text-xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="text-slate-500 mt-2 mb-5">
                {item.description}
              </p>

              {item.title === 'Create Tournament' ? (
                <Link to="/create-tournament" className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-semibold">
                  Open
                </Link>
              ) : item.title === 'Manage Teams' ? (
                <Link to="/manage-teams" className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-semibold">
                  Open
                </Link>
              ) : item.title === 'Manage Players' ? (
                <Link to="/manage-players" className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-semibold">
                  Open
                </Link>
              ) : item.title === 'Manage Matches' ? (
                <Link to="/manage-matches" className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-semibold">
                  Open
                </Link>
              ) : item.title === 'Live Scoring' ? (
                <Link to="/live-scoring" className="inline-block bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-semibold">
                  Open
                </Link>
              ) : null}

            </div>
          ))}
        </div>

      </main>
    </div>
  )
}

export default OrganizerDashboard
