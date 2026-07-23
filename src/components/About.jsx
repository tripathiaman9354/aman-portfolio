import useFadeIn from '../hooks/useFadeIn'
import '../styles/About.css'

const STATS = [
  { n: '3+',   l: 'Projects Built' },
  { n: '2x',   l: 'Internships' },
  { n: '10+',  l: 'Technologies' },
  { n: 'MCA',  l: 'Degree' },
]

function About() {
  const ref = useFadeIn()

  return (
    <section id="about">
      <div className="section-wrapper about fade-in" ref={ref}>
        <h2 className="section-title">Who <span>I Am</span></h2>
        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm an MCA graduate and Full Stack Developer specializing in{' '}
              <strong className="highlight">Spring Boot</strong> and{' '}
              <strong className="highlight">React.js</strong>. I love turning complex
              backend challenges into clean, scalable solutions — from JWT-secured APIs
              to role-based dashboards.
            </p>
            <p>
              Recently completed a <span className="text-white">6-month internship
              at Lava International Ltd.</span> where I built enterprise-grade
              Spring Boot + Thymeleaf applications with role-based authentication
              and MySQL integration.
            </p>
            <p>
              Currently working as a{' '}
              <strong className="highlight">Full Stack Developer Intern at NABENG
              Software Technologies</strong>, building an{' '}
              <strong className="highlight">ISBN-based Library Management System</strong>{' '}
              — a full-stack platform with multi-role dashboards, book rental workflows,
              and external API integration.
            </p>
            <p>
              Fluent in Hindi & English, with A2-level French. Actively seeking
              full-time entry-level Java/Spring Boot Developer opportunities
              post-internship.
            </p>
          </div>

          <div className="about-stats">
            {STATS.map(s => (
              <div className="stat-card" key={s.l}>
                <div className="stat-number">{s.n}</div>
                <div className="stat-label">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About