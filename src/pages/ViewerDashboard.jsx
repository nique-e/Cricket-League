
import { Link } from 'react-router-dom'
import LiveMatches from '../componets/LiveMatches'
import PointsTable from '../componets/PointsTable'
import PlayerRankings from '../componets/PlayerRankings'
import RecentResults from '../componets/RecentResults'
import Teams from '../componets/Teams'
import Footer from '../componets/Footer'

function ViewerDashboard() {
  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-slate-950 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">
          <span className="text-green-400">LEAGUE</span> CRICKET
        </h1>
        <Link to="/" className="text-sm hover:text-green-400">
          Back to Home
        </Link>
      </nav>

      <main className="max-w-7xl mx-auto px-5 py-10">
        <div className="mb-10">
          <p className="text-green-600 font-semibold">VIEWER PANEL</p>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">
            Welcome, Cricket Fan!
          </h2>
          <p className="text-slate-500 mt-2">
            Follow live matches, tournaments, teams and player rankings.
          </p>
        </div>

        <LiveMatches />
        <PointsTable />
        <PlayerRankings />
        <RecentResults />
        <Teams />
      </main>

      <Footer />
    </div>
  )
}

export default ViewerDashboard
