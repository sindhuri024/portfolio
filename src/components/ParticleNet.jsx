import { useEffect, useRef } from 'react'
import './ParticleNet.css'

const PARTICLE_COUNT = 70
const MAX_DIST       = 150
const MOUSE_DIST     = 200   // radius for mouse interaction
const REPEL_DIST     = 80    // radius for particle push
const REPEL_FORCE    = 2.5
const SPEED          = 0.3
const DOT_COLOR      = 'rgba(79, 70, 229, VAL)'
const LINE_COLOR     = 'rgba(79, 70, 229, VAL)'
const MOUSE_LINE     = 'rgba(79, 70, 229, VAL)'

function rand(min, max) { return min + Math.random() * (max - min) }

export default function ParticleNet() {
  const canvasRef = useRef(null)
  const mouseRef  = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Track mouse & touch
    const onMove = (x, y) => { mouseRef.current = { x, y } }
    const onMouseMove  = e => onMove(e.clientX, e.clientY)
    const onTouchMove  = e => {
      e.preventDefault()
      onMove(e.touches[0].clientX, e.touches[0].clientY)
    }
    const onLeave = () => { mouseRef.current = { x: -9999, y: -9999 } }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onLeave)
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onLeave)

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x:   rand(0, canvas.width),
      y:   rand(0, canvas.height),
      vx:  rand(-SPEED, SPEED),
      vy:  rand(-SPEED, SPEED),
      r:   rand(1.5, 3),
      ox:  0,  // offset from repel
      oy:  0,
    }))

    let raf

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const { x: mx, y: my } = mouseRef.current

      for (const p of particles) {
        // Repel particles near cursor
        const dx   = p.x - mx
        const dy   = p.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < REPEL_DIST && dist > 0) {
          const force = (REPEL_DIST - dist) / REPEL_DIST * REPEL_FORCE
          p.vx += (dx / dist) * force * 0.08
          p.vy += (dy / dist) * force * 0.08
        }

        // Dampen velocity back toward base speed
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > SPEED * 4) {
          p.vx *= 0.95
          p.vy *= 0.95
        }

        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
      }

      // Particle–particle lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx   = particles[i].x - particles[j].x
          const dy   = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * 0.13
            ctx.beginPath()
            ctx.strokeStyle = LINE_COLOR.replace('VAL', alpha.toFixed(3))
            ctx.lineWidth   = 1
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      // Mouse → particle lines
      for (const p of particles) {
        const dx   = p.x - mx
        const dy   = p.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < MOUSE_DIST) {
          const alpha = (1 - dist / MOUSE_DIST) * 0.45
          ctx.beginPath()
          ctx.strokeStyle = MOUSE_LINE.replace('VAL', alpha.toFixed(3))
          ctx.lineWidth   = 1
          ctx.moveTo(mx, my)
          ctx.lineTo(p.x, p.y)
          ctx.stroke()
        }
      }

      // Dots — glow brighter near cursor
      for (const p of particles) {
        const dx    = p.x - mx
        const dy    = p.y - my
        const dist  = Math.sqrt(dx * dx + dy * dy)
        const close = dist < MOUSE_DIST
        const alpha = close ? 0.7 : 0.25
        const r     = close ? p.r * 1.4 : p.r

        ctx.beginPath()
        ctx.fillStyle = DOT_COLOR.replace('VAL', alpha.toFixed(2))
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Cursor dot
      if (mx > 0) {
        ctx.beginPath()
        ctx.fillStyle = 'rgba(79, 70, 229, 0.5)'
        ctx.arc(mx, my, 4, 0, Math.PI * 2)
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-net" />
}
