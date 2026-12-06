import Navbar from './components/Navbar'
import SubNavbar from './components/SubNavbar'
import Hero from './components/sections/Hero'
import Work from './components/sections/Work'
import Services from './components/sections/Services'
import About from './components/sections/About'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'
import ScrollShapes from './components/ScrollShapes'

function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <ScrollShapes />
      <Navbar />
      <SubNavbar />
      <main>
        <Hero />
        <Work />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
