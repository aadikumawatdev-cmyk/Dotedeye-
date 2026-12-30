
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/homepage/homepage'
import About from './pages/About page/About'
import Footer from './components/Footer.js'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  )
}

export default App
