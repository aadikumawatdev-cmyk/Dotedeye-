import About from './pages/About.js'
import Footer from './components/Footer.js'
import './App.css'

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <About />
      <Footer />
    </>
  )
}

export default App
