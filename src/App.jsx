import Navbar from './components/Navbar'
import ParticleNet from './components/ParticleNet'
import MatrixRain from './components/MatrixRain'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import Highlights from './components/Highlights'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <ParticleNet />
      <MatrixRain />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Skills />
        <Projects />
        <Experience />
<Contact />
      </main>
      <footer className="footer">
        <p>Designed & built by Naga Sindhuri Munjila · Hosted on GitHub Pages</p>
      </footer>
    </div>
  )
}
