import { useState, useRef, useEffect } from 'react'
import { PROJECTS } from '../data/data'
import useFadeIn from '../hooks/useFadeIn'
import '../styles/Projects.css'

const imageModules = import.meta.glob('../assets/*.{png,jpg,jpeg}', { eager: true })

function getImage(filename) {
  const path = `../assets/${filename}`
  return imageModules[path]?.default
}

function StatusBadge({ status }) {
  if (status === 'in-progress') {
    return <span className="proj-status proj-status--wip">✓ Completed</span>
  }
  if (status === 'completed') {
    return <span className="proj-status proj-status--done">✓ Completed</span>
  }
  return null
}

function ProjectThumb({ screenshots, title }) {
  const [index, setIndex] = useState(0)

  if (!screenshots || screenshots.length === 0) return null

  const prev = (e) => {
    e.stopPropagation()
    setIndex((i) => (i === 0 ? screenshots.length - 1 : i - 1))
  }

  const next = (e) => {
    e.stopPropagation()
    setIndex((i) => (i === screenshots.length - 1 ? 0 : i + 1))
  }

  return (
    <div className="project-thumb">
      <img src={getImage(screenshots[index])} alt={`${title} screenshot ${index + 1}`} />

      {screenshots.length > 1 && (
        <>
          <button className="thumb-nav thumb-nav--left" onClick={prev}>‹</button>
          <button className="thumb-nav thumb-nav--right" onClick={next}>›</button>

          <div className="thumb-dots">
            {screenshots.map((_, i) => (
              <span
                key={i}
                className={`thumb-dot ${i === index ? 'thumb-dot--active' : ''}`}
                onClick={(e) => { e.stopPropagation(); setIndex(i) }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-card__top">
        <span className="project-num">{project.id}</span>
        <StatusBadge status={project.status} />
      </div>

      {project.screenshots && project.screenshots.length > 0 ? (
        <ProjectThumb screenshots={project.screenshots} title={project.title} />
      ) : (
        <div className="project-icon">{project.icon}</div>
      )}

      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.desc}</p>

      <div className="project-stack">
        {project.stack.map(s => (
          <span className="stack-pill" key={s}>{s}</span>
        ))}
      </div>

      <div className="project-links">
        {project.github ? (
          <a className="proj-link" href={project.github} target="_blank" rel="noopener noreferrer">
            ⬡ GitHub
          </a>
        ) : project.internal ? (
          <span className="proj-link proj-link--muted">⬡ Internal Project</span>
        ) : null}

        {project.youtube && (
          <a className="proj-link" href={project.youtube} target="_blank" rel="noopener noreferrer">
            ▶ Watch Demo
          </a>
        )}

        {project.live && (
          <a className="proj-link" href={project.live} target="_blank" rel="noopener noreferrer">
            ↗ Live Demo
          </a>
        )}
      </div>
    </div>
  )
}

function Projects() {
  const ref = useFadeIn()
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateArrows = () => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 5)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5)
  }

  useEffect(() => {
    updateArrows()
    const el = scrollRef.current
    if (!el) return

    el.addEventListener('scroll', updateArrows)
    window.addEventListener('resize', updateArrows)

    return () => {
      el.removeEventListener('scroll', updateArrows)
      window.removeEventListener('resize', updateArrows)
    }
  }, [])

  const scroll = (dir) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.querySelector('.project-card')?.offsetWidth || 340
      scrollRef.current.scrollBy({ left: dir * (cardWidth + 24), behavior: 'smooth' })
    }
  }

  return (
    <section id="projects">
      <div className="section-wrapper fade-in" ref={ref}>
        <h2 className="section-title">What I've <span>Built</span></h2>

        <div className="projects-slider">
          {canScrollLeft && (
            <button className="projects-arrow projects-arrow--left" onClick={() => scroll(-1)}>‹</button>
          )}

          <div className="projects-grid" ref={scrollRef}>
            {PROJECTS.map(p => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>

          {canScrollRight && (
            <button className="projects-arrow projects-arrow--right" onClick={() => scroll(1)}>›</button>
          )}
        </div>

        <p className="projects-more">
          More projects coming soon — stay tuned
        </p>
      </div>
    </section>
  )
}

export default Projects