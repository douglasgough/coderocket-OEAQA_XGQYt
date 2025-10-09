import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import Browse from './pages/Browse'
import LoopDetail from './pages/LoopDetail'
import ArtistProfile from './pages/ArtistProfile'
import ArtistDashboard from './pages/ArtistDashboard'
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/loop/:id" element={<LoopDetail />} />
          <Route path="/artist/:name" element={<ArtistProfile />} />
          <Route path="/artist-dashboard" element={<ArtistDashboard />} />
        </Routes>
      </div>
    </Router>
  )
}
export default App