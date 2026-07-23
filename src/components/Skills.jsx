import { useState, useRef, useEffect } from 'react'
import { SKILLS } from '../data/data'
import useFadeIn from '../hooks/useFadeIn'
import '../styles/Skills.css'

function Skills() {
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
      const cardWidth = scrollRef.current.querySelector('.skill-card')?.offsetWidth || 260
      scrollRef.current.scrollBy({ left: dir * (cardWidth + 20), behavior: 'smooth' })
    }
  }

  return (
    <section id="skills">
      <div className="section-wrapper fade-in" ref={ref}>
        <h2 className="section-title">What I <span>Know</span></h2>

        <div className="skills-slider">
          {canScrollLeft && (
            <button className="skills-arrow skills-arrow--left" onClick={() => scroll(-1)}>‹</button>
          )}

          <div className="skills-grid" ref={scrollRef}>
            {SKILLS.map(cat => (
              <div className="skill-card" key={cat.cat}>
                <p className="skill-cat">{cat.cat}</p>
                <div className="skill-tags">
                  {cat.tags.map(tag => (
                    <span className="skill-tag" key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {canScrollRight && (
            <button className="skills-arrow skills-arrow--right" onClick={() => scroll(1)}>›</button>
          )}
        </div>
      </div>
    </section>
  )
}

export default Skills