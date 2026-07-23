import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import About    from './components/About'
import Skills   from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact  from './components/Contact'
import Footer   from './components/Footer'
import MatrixBackground from './components/MatrixBackground'
import useTheme from './hooks/useTheme'

function App() {
  const { theme, toggle } = useTheme()

  return (
    <>
      <MatrixBackground theme={theme} />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
