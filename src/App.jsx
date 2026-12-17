import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Skills } from './components/Skills'
import { WorkGallery } from './components/WorkGallery'

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#231B17]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-[#6B2D39] focus:bg-[#FAF7F2] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#231B17]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <WorkGallery />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
