import { useEffect, useRef } from 'react'

const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ01アBCDEF{}[];()<>'.split('')
const SNIPPETS = [
  '@RestController','@SpringBootApplication','@Autowired','SELECT * FROM','JWT.verify()',
  'useState(null)','useEffect(() =>','public class','private final','@GetMapping',
  'ResponseEntity<>','JpaRepository','@RequestBody','async/await','return response;',
  'import React','@Service','@Entity','@Column','mvn install','npm run dev',
]
const COL_W = 18

function useMatrixRain(theme) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let drops = []
    let particles = []
    let animId

    const isDark = theme === 'dark'
    const matrixColor   = isDark ? 'rgba(0,212,255,' : 'rgba(0,112,201,'
    const particleColor = isDark ? 'rgba(0,212,255,' : 'rgba(0,100,180,'

    function resize() {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
      const cols = Math.ceil(canvas.width / COL_W)
      drops = Array(cols).fill(0).map(() => Math.random() * -100)
    }

    function initParticles() {
      particles = Array.from({ length: 20 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        text: SNIPPETS[Math.floor(Math.random() * SNIPPETS.length)],
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.22,
        opacity: Math.random() * 0.15 + 0.04,
        size: Math.random() * 4 + 9,
      }))
    }

    resize()
    initParticles()
    window.addEventListener('resize', resize)

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Matrix rain
      ctx.font = `${COL_W * 0.7}px 'Space Mono', monospace`
      drops.forEach((y, i) => {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)]
        const x = i * COL_W
        ctx.fillStyle = matrixColor + '0.55)'
        ctx.fillText(char, x, y * COL_W)
        for (let t = 1; t < 6; t++) {
          if (y - t > 0) {
            const tc = CHARS[Math.floor(Math.random() * CHARS.length)]
            ctx.fillStyle = matrixColor + Math.max(0, 0.07 - t * 0.01) + ')'
            ctx.fillText(tc, x, (y - t) * COL_W)
          }
        }
        if (y * COL_W > canvas.height && Math.random() > 0.975) drops[i] = 0
        else drops[i] += 0.28
      })

      // Floating code snippets
      particles.forEach(p => {
        ctx.font = `${p.size}px 'Space Mono', monospace`
        ctx.fillStyle = particleColor + p.opacity + ')'
        ctx.fillText(p.text, p.x, p.y)
        p.x += p.vx
        p.y += p.vy
        if (p.x < -200) p.x = canvas.width + 50
        if (p.x > canvas.width + 200) p.x = -100
        if (p.y < -30)  p.y = canvas.height + 10
        if (p.y > canvas.height + 30) p.y = -10
      })

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [theme])

  return canvasRef
}

export default useMatrixRain
