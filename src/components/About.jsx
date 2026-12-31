import { useState, useEffect } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './About.css'

function CountUp({ to, suffix = '', started }) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!started) return
    const dur = 1400
    const startTime = Date.now()
    const tick = () => {
      const p = Math.min((Date.now() - startTime) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(eased * to))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [started, to])
  return <>{val}{suffix}</>
}

const stats = [
  { icon: '🗓️', to: 5,   suffix: '+',  label: 'Years of Experience',           type: 'count' },
  { icon: '☁️', to: 3,   suffix: '',   label: 'Cloud Platforms (AWS/Azure/GCP)', type: 'count' },
  { icon: '⚡', to: 100, suffix: 'M+', label: 'Rows Processed Daily',            type: 'count' },
  { icon: '🚀', val: '47s',            label: 'Dashboard Triage (was 45 min)',    type: 'static' },
]

const highlights = [
  { icon: '🏢', text: 'eBay · Farmers Insurance · IBM'                              },
  { icon: '📦', text: 'Iceberg · Delta Lake · Parquet · ORC · Avro — multi-format'  },
  { icon: '🌐', text: 'Multi-source ingestion: APIs, Kafka, logs, DBs, files'       },
  { icon: '🤖', text: 'GenAI tools to accelerate development, review & debugging'   },
  { icon: '🎓', text: 'MS IT — Arizona State University, Dec 2024'                  },
]

export default function About() {
  const [ref, visible] = useScrollAnimation()

  return (
    <section id="about">
      <div className="container">
        <p className="section-label">02 · About</p>
        <h2 className="section-title">Who I <span>Am</span></h2>

        <div ref={ref} className={`about-grid scroll-reveal ${visible ? 'visible' : ''}`}>

          <div className="about-text">
            <p>
              Data Engineer with 5+ years operating large-scale platforms across AWS, Azure, and GCP —
              batch pipelines, real-time Kafka &amp; Flink streams, Hadoop ecosystems, OLAP cube builds,
              and cloud-native warehouses processing 100M+ rows daily across multiple file formats
              (Iceberg, Delta Lake, Parquet, ORC, Avro) and sources.
            </p>
            <p>
              Lately, I've layered in <strong className="accent-gradient">AI tooling</strong> —
              MCP servers and agentic workflows that give teams instant, conversational access to
              their data infrastructure. My GRO Intelligence MCP at eBay cut triage from 45 minutes
              to under 1 minute. I also use GenAI tools daily to accelerate development, code review,
              and debugging.
            </p>

            <div className="about-highlights">
              {highlights.map(h => (
                <div key={h.text} className="about-highlight-row">
                  <span className="highlight-icon">{h.icon}</span>
                  <span className="highlight-text">{h.text}</span>
                </div>
              ))}
            </div>

          </div>

          <div className="about-stats">
            {stats.map((s, i) => (
              <div key={i} className="stat-card">
                <span className="stat-icon">{s.icon}</span>
                <span className="stat-num">
                  {s.type === 'count'
                    ? <CountUp to={s.to} suffix={s.suffix} started={visible} />
                    : s.val}
                </span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
