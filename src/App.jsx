import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/sections/About'
import Solutions from './components/sections/Solutions'
import SystemShowcase from './components/sections/SystemShowcase'
import Benefits from './components/sections/Benefits'
import HowItWorks from './components/sections/HowItWorks'
import FinalCTA from './components/sections/FinalCTA'
import Footer from './components/sections/Footer'

export default function App() {
  return (
    <div className="bg-void min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Solutions />
        <SystemShowcase />
        <Benefits />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
