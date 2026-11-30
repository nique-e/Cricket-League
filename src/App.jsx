
import { Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import OrganizerDashboard from './pages/OrganizerDashboard'
import ViewerDashboard from './pages/ViewerDashboard'
import CreateTournament from './pages/CreateTournament'
import ManageTeams from './pages/ManageTeams'
import ManagePlayers from './pages/ManagePlayers'
import ManageMatches from './pages/ManageMatches'
import LiveScoring from './pages/LiveScoring'

import Navbar from './componets/Navbar'
import Hero from './componets/Hero'
import LiveMatches from './componets/LiveMatches'
import Tournaments from './componets/Tournaments'
import PointsTable from './componets/PointsTable'
import PlayerRankings from './componets/PlayerRankings'
import RecentResults from './componets/RecentResults'
import Teams from './componets/Teams'
import Footer from './componets/Footer'
import Login from './pages/Login'

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <LiveMatches />
      <Tournaments />
      <PointsTable />
      <PlayerRankings />
      <RecentResults />
      <Teams />
      <Footer />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/organizer-dashboard" element={<OrganizerDashboard />} />

      <Route path="/viewer-dashboard" element={<ViewerDashboard />} />

      <Route path="/create-tournament" element={<CreateTournament />} />

      <Route path="/manage-teams" element={<ManageTeams />} />

      <Route path="/manage-players" element={<ManagePlayers />} />

      <Route path="/manage-matches" element={<ManageMatches />} />

      <Route path="/live-scoring" element={<LiveScoring />} />
    </Routes>
    
    
  )
}

export default App
