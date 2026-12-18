import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProjectGrid from './components/ProjectGrid'
import PersonalWork from './components/PersonalWork'
import Resume from './components/Resume'
import Footer from './components/Footer'

// The resume is its own view at #resume. A hash works on GitHub Pages without
// any routing setup; every other hash is a section on the home view.
function App() {
  const [onResume, setOnResume] = useState(window.location.hash === '#resume')

  useEffect(() => {
    const onHashChange = () => setOnResume(window.location.hash === '#resume')
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // After switching views, jump to the linked section, or to the top
  useEffect(() => {
    const id = window.location.hash.slice(1)
    const section = !onResume && id && document.getElementById(id)
    if (section) section.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [onResume])

  return (
    <>
      <Navbar />
      {onResume ? (
        <Resume />
      ) : (
        <main>
          <Hero />
          <ProjectGrid />
          <PersonalWork />
        </main>
      )}
      <Footer />
    </>
  )
}

export default App
