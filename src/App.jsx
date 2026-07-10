import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProjectArchive from './components/ProjectArchive'
import ExperienceTimeline from './components/ExperienceTimeline'
import SignalSection from './components/SignalSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <ProjectArchive />
        <ExperienceTimeline />
        <SignalSection />
      </main>
      <Footer />
    </div>
  )
}
