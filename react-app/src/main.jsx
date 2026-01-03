import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import './git_saket.css'
import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Footer from './components/Footer'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <Header />
      <About />
      <Skills />
      <Projects />
      <Footer />
    </div>
  </StrictMode>
)
