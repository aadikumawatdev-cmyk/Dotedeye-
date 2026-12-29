
import Navbar from './components/Navbar'
import HomePage from './pages/homepage/homepage'
import Footer from './components/Footer.js'
import './App.css'

function App() {
  return (
    <>
      {/* <a href="#main-content" className="skip-link">
        Skip to main content
      </a> */}

      <Navbar />

      <main id="main-content">
        <HomePage />
      </main>

      <Footer />
    </>
  )
}

export default App
