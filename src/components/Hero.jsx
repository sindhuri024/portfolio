import { useState, useEffect } from 'react'
import './Hero.css'

const ROLES = [
  'Data Engineer',
  'AI Tools Builder',
  'Beach Person',
  'Music & Concerts Lover',
  'World Traveler',
  'Curious Mind',
]

const TAGS = [
  { emoji: '⚡', label: 'Spark · Flink · Kafka'  },
  { emoji: '☁️', label: 'AWS · Azure · GCP'      },
  { emoji: '📦', label: 'Iceberg · Delta Lake'    },
  { emoji: '🤖', label: 'MCP · Claude API'        },
  { emoji: '🏖️', label: 'Beach Person'            },
  { emoji: '🎵', label: 'Music & Festivals'        },
  { emoji: '✈️', label: 'Always Traveling'        },
]

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [fading,  setFading]  = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setRoleIdx(i => (i + 1) % ROLES.length)
        setFading(false)
      }, 300)
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="hero" className="hero">
      <div className="container hero-inner">

        <div className="hero-content">

          <p className="hero-greeting animate-fade-up" style={{ animationDelay: '0.05s' }}>
            Hi, I'm Sindhu <span className="wave">👋</span>
          </p>

          <h1 className="hero-name animate-fade-up" style={{ animationDelay: '0.15s' }}>
            Naga Sindhuri<br />Munjila
          </h1>

          <div className="hero-role-wrap animate-fade-up" style={{ animationDelay: '0.25s' }}>
            <span className="hero-role-prefix">I'm a </span>
            <span className={`hero-role-word ${fading ? 'role-fade-out' : 'role-fade-in'}`}>
              {ROLES[roleIdx]}
            </span>
          </div>

          <p className="hero-bio animate-fade-up" style={{ animationDelay: '0.35s' }}>
            I'm Sindhu — equal parts data nerd and adventure chaser. I've spent 5+ years building
            the kind of data platforms that handle 100M+ rows a day without breaking a sweat —
            Spark jobs, Kafka streams, Iceberg &amp; Delta tables, Hadoop ecosystems, the works.
            Lately I've been pairing that with <span className="highlight-ai">AI tooling</span>,
            building MCP servers that make complex data infrastructure feel effortless.
            When I'm not deep in pipelines, I'm at a concert, on a beach, or already
            plotting my next trip somewhere new.
          </p>

          <div className="hero-tags animate-fade-up" style={{ animationDelay: '0.45s' }}>
            {TAGS.map(t => (
              <span key={t.label} className="hero-tag">
                {t.emoji} {t.label}
              </span>
            ))}
          </div>

          <div className="hero-cta animate-fade-up" style={{ animationDelay: '0.55s' }}>
            <a href="#projects" className="btn-primary">See my work</a>
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Sindhuri_Munjila_Resume.pdf"
              className="btn-secondary"
            >
              ↓ Resume
            </a>
            <a href="#contact" className="btn-ghost">Say hello</a>
          </div>

        </div>

        <div className="hero-photo animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="hero-photo-ring">
            <img
              src={`${import.meta.env.BASE_URL}headshot.jpg`}
              alt="Naga Sindhuri Munjila"
              className="hero-photo-img"
            />
          </div>
          <div className="hero-photo-badge">
            <span className="hero-pill-dot" /> Open to new roles
          </div>
        </div>

      </div>
    </section>
  )
}
