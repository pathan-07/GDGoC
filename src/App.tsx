import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Homepage from './components/Homepage'
import Leaderboard from './components/Leaderboard'
import Syllabus from './components/Syllabus'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/syllabus" element={<Syllabus />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
