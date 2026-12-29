
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './pages/About page/About.js'
import Footer from './components/Footer.js'
import './App.css'

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
      </main>

      <Footer />
    </>
  )
}

export default App
