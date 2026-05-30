import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import EmotionalPain from './sections/EmotionalPain'
import BreathingExperience from './sections/BreathingExperience'
import About from './sections/About'
import ParticipantForm from './sections/ParticipantForm'
import TransformationTimeline from './sections/TransformationTimeline'
import Testimonials from './sections/Testimonials'
import DivineQuote from './sections/DivineQuote'
import FinalCTA from './sections/FinalCTA'
import Footer from './sections/Footer'
import { useLenis } from './hooks/useLenis'

export default function App() {
  useLenis()

  return (
    <div className="app-shell">
      <a href="#hero" className="skip-link">Skip to content</a>
      <div className="app-aurora" aria-hidden="true" />
      <div className="app-noise" aria-hidden="true" />
      <Navbar />
      <main id="main-content">
        <Hero />
        <EmotionalPain />
        <BreathingExperience />
        <About />
        <ParticipantForm />
        <TransformationTimeline />
        <Testimonials />
        <DivineQuote />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
