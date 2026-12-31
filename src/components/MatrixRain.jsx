import { useEffect, useRef, useState } from 'react'
import './MatrixRain.css'

const DATA_WORDS = [
  'SELECT', 'FROM', 'JOIN', 'FLINK', 'KAFKA', 'SPARK',
  'HDFS', 'ETL', 'MCP', 'API', 'GCP', 'HIVE', 'SQL',
  '✦', '✧', '◦', '·', '✿', '❋', '∘', '⋆', '✺', '❀',
  '0', '1', '>>', '|>', '{}',
]

export default function MatrixRain() {
  const canvasRef = useRef(null)
  const [fading, setFading]   = useState(false)
  const [done,   setDone]     = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const fontSize = 13
    const colW     = fontSize * 2.4
    let cols  = Math.floor(canvas.width / colW)
    let drops = Array(cols).fill(0).map(() => Math.random() * -60)

    // Visible but not neon — indigo/violet mid-tones
    const palette = [
      'rgba(99,  102, 241, VAL)',   // indigo
      'rgba(124,  58, 237, VAL)',   // violet
      'rgba(139, 92,  246, VAL)',   // purple
      'rgba(79,  70,  229, VAL)',   // deep indigo
      'rgba(167, 139, 250, VAL)',   // soft lavender
    ]

    const draw = () => {
      cols  = Math.floor(canvas.width / colW)
      if (drops.length !== cols) drops = Array(cols).fill(0).map(() => Math.random() * -60)

      // Very soft fade — keeps trails light
      ctx.fillStyle = 'rgba(5, 8, 20, 0.2)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      for (let i = 0; i < cols; i++) {
        const word  = DATA_WORDS[Math.floor(Math.random() * DATA_WORDS.length)]
        const alpha = (0.45 + Math.random() * 0.45).toFixed(2)
        const color = palette[Math.floor(Math.random() * palette.length)].replace('VAL', alpha)
        ctx.fillStyle = color
        ctx.font      = `${fontSize}px "JetBrains Mono", monospace`
        ctx.fillText(word, i * colW, drops[i] * fontSize)

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.97) drops[i] = 0
        drops[i] += 0.55
      }
    }

    const interval  = setInterval(draw, 45)
    const fadeTimer = setTimeout(() => setFading(true), 4500)
    const doneTimer = setTimeout(() => setDone(true),   6000)

    return () => {
      clearInterval(interval)
      clearTimeout(fadeTimer)
      clearTimeout(doneTimer)
      window.removeEventListener('resize', resize)
    }
  }, [])

  if (done) return null

  return (
    <div className={`intro-overlay ${fading ? 'intro-fade' : ''}`}>
      <canvas ref={canvasRef} className="intro-canvas" />

      <div className="intro-card">
        <span className="intro-sparkle">✦</span>
        <p className="intro-eyebrow">welcome to the portfolio of</p>
        <h1 className="intro-name">Naga Sindhuri Munjila</h1>
        <p className="intro-role">Data Engineer · AI Tools Builder</p>
        <div className="intro-bar">
          <div className="intro-bar-fill" />
        </div>
        <span className="intro-sparkle intro-sparkle--bottom">❋</span>
      </div>
    </div>
  )
}
