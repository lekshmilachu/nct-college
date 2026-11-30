
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Stats from './components/Stats'
import Programs from './components/Programs'
import Facilities from './components/Facilities'
import Placements from './components/Placements'
import CampusLife from './components/CampusLife'
import News from './components/News'
import Testimonials from './components/Testimonials'
import Admissions from './components/Admissions'
import Contact from './components/Contact'
import './App.css'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Stats />
        <Programs />
        <Facilities />
        <Placements />
        <CampusLife/>
        <News/>
        <Testimonials/>
        <Admissions/>
        <Contact/>
      </main>
    </>
  )
}

export default App
