
import { Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import OrganizerDashboard from './pages/OrganizerDashboard'
import ViewerDashboard from './pages/ViewerDashboard'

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
    </Routes>
  )
}

export default App
