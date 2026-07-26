import { Routes, Route } from 'react-router-dom'
import TabBar from './components/TabBar.jsx'
import Sidebar from './components/Sidebar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'

export default function App() {
  return (
    <div className="app-shell">
      <TabBar />
      <div className="app-body">
        <Sidebar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  )
}
