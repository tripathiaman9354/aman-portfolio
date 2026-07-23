import { useState, useEffect } from 'react'
import '../styles/Hero.css'

const ROLES = [
  'Full Stack Developer',
  'Spring Boot Engineer',
  'React Developer',
  'Backend Architect',
  'Problem Solver',
]

function useTyped(strings) {
  const [text, setText]         = useState('')
  const [strIdx, setStrIdx]     = useState(0)
  const [charIdx, setCharIdx]   = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = strings[strIdx]
    const delay   = deleting ? 45 : 85

    const timer = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setText(current.slice(0, charIdx + 1))
        setCharIdx(c => c + 1)
      } else if (!deleting && charIdx === current.length) {
        setTimeout(() => setDeleting(true), 1800)
      } else if (deleting && charIdx > 0) {
        setText(current.slice(0, charIdx - 1))
        setCharIdx(c => c - 1)
      } else {
        setDeleting(false)
        setStrIdx(i => (i + 1) % strings.length)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIdx, deleting, strIdx, strings])

  return text
}

function Hero() {
  const typedText = useTyped(ROLES)

  return (
    <section className="hero" id="home">
      {/* Available badge */}
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          Available for opportunities
        </div>      

        <h1 className="hero-name">
          Hi, I'm <br />
          <span className="hero-name__outline">Aman Kumar</span> Tripathi
        </h1>

        <p className="hero-role">
          {typedText}
          <span className="cursor">|</span>
        </p>

        <p className="hero-bio">
          I build scalable web applications with clean code and thoughtful UX. Specializing in 
          Spring Boot backends, secure REST APIs, and React frontends — from role-based admin 
          portals to full-stack platforms with real-world integrations like payments and 
          file management.
        </p>

        <div className="hero-actions">
          <a className="btn-primary" href="#projects">View My Work →</a>
          <a className="btn-ghost"   href="#contact">Let's Connect</a>
        </div>

        <div className="hero-scroll">
          <div className="hero-scroll__line" />
          <span>SCROLL TO EXPLORE</span>
        </div>
      </div>
      
      <div className="hero-photo">
        <img src={`${import.meta.env.BASE_URL}profile.png`} alt="Aman Kumar Tripathi" />
      </div>
    </section>
  )
}

export default Hero
