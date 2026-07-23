import { useState, useEffect } from 'react'
import '../styles/Navbar.css'

const LINKS = [
  { href: '#about',      label: 'About'      },
  { href: '#skills',     label: 'Skills'     },
  { href: '#experience', label: 'Experience' },
  { href: '#projects',   label: 'Projects'   },
  { href: '#contact',    label: 'Contact'    },
]

function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <a href="#home" className="nav-logo">
        <span className="nav-logo-icon">&lt;AKT/&gt;</span>
      </a>

      <ul className={`nav-links ${open ? 'nav-links--open' : ''}`}>
        {LINKS.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={close}>{l.label}</a>
          </li>
        ))}

        <li className="nav-resume-mobile">
          <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noopener noreferrer" className="mobile-resume-btn" onClick={close}>
            ↓ Download Resume
          </a>
        </li>
      </ul>

      <div className="nav-right">
        <button className="theme-toggle" onClick={onToggleTheme} aria-label="Toggle dark/light mode" title={theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'}>
          <span className="toggle-track">
            <span className="toggle-thumb"></span>
          </span>
          <span className="toggle-label">{theme === 'dark' ? '🌙' : '☀️'}</span>
        </button>

        <a className="nav-cta" href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noopener noreferrer">
          Resume ↓
        </a>
      </div>

      <button className={`hamburger ${open ? 'hamburger--open' : ''}`} aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  )
}

export default Navbar
