import { EXPERIENCE } from '../data/data'
import useFadeIn from '../hooks/useFadeIn'
import '../styles/Experience.css'

function Experience() {
  const ref = useFadeIn()

  return (
    <section id="experience">
      <div className="section-wrapper fade-in" ref={ref}>
        <h2 className="section-title">Where I've <span>Worked</span></h2>

        <div className="exp-timeline">
          {EXPERIENCE.map((job, i) => (
            <div className="exp-item" key={i}>
              <div className="exp-period">{job.period}</div>
              <div className="exp-card">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-title">{job.title}</h3>
                    <p className="exp-company">{job.company} · {job.location}</p>
                  </div>
                  <span className="exp-badge">Internship</span>
                </div>
                <ul className="exp-points">
                  {job.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
