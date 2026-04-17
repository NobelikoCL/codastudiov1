import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './lib/AuthContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Pricing from './pages/Pricing'
import About from './pages/About'
import Backoffice from './pages/Backoffice'
import AssistantWidget from './components/AssistantWidget'
import './App.css'

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="blob blob-cyan"></div>
        <div className="blob blob-purple"></div>
        <div className="blob blob-orange"></div>
        
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/servicios" element={<Pricing />} />
            <Route path="/nosotros" element={<About />} />
            <Route path="/admin" element={<Backoffice />} />
          </Routes>
        </main>
        <Footer />
        <AssistantWidget />
      </AuthProvider>
    </Router>
  )
}

export default App
