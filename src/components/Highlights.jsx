import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './Highlights.css'

const clouds = [
  { name: 'Google Cloud Platform', color: '#4285f4' },
  { name: 'Amazon Web Services',   color: '#ff9900' },
  { name: 'Microsoft Azure',       color: '#0078d4' },
]

export default function Highlights() {
  const [ref, visible] = useScrollAnimation()

  return (
    <section id="highlights">
      <div className="container">
        <p className="section-label">01 · Highlights</p>
        <h2 className="section-title">By the <span>numbers</span>.</h2>

        <div ref={ref} className={`bento-grid scroll-reveal ${visible ? 'visible' : ''}`}>

          <div className="bento-card bento-dark bento-hero">
            <p className="bento-eyebrow">GRO Intelligence MCP · eBay</p>
            <p className="bento-big">&lt; 1 min</p>
            <p className="bento-desc">
              Dashboard triage time — down from 45+ minutes of manual lineage tracing,
              network tab inspection, and pipeline checks. Used by the team daily.
            </p>
          </div>

          <div className="bento-card bento-light bento-academic">
            <p className="bento-eyebrow">Academic standing</p>
            <p className="bento-headline">4.0 GPA.</p>
            <p className="bento-sub">MS in Information Technology, Arizona State University. Dec 2024.</p>
          </div>

          <div className="bento-card bento-light bento-pipes">
            <p className="bento-eyebrow">Oracle → HDFS Migration</p>
            <p className="bento-big-dark">40+</p>
            <p className="bento-sub">pipelines migrated across 5+ teams with zero data loss and zero SLA breaches.</p>
          </div>

          <div className="bento-card bento-light bento-clouds">
            <p className="bento-eyebrow">Cloud platforms</p>
            <ul className="bento-list">
              {clouds.map(c => (
                <li key={c.name}>
                  <span className="bento-dot" style={{ background: c.color }} />
                  <strong>{c.name}</strong>
                </li>
              ))}
            </ul>
          </div>

          <div className="bento-card bento-dark bento-dash">
            <p className="bento-eyebrow">GRO Platform coverage</p>
            <p className="bento-big">26</p>
            <p className="bento-desc">dashboard routes across seller, inventory &amp; merchandising analytics.</p>
          </div>

          <div className="bento-card bento-light bento-open">
            <p className="bento-eyebrow">Right now</p>
            <p className="bento-headline">
              Open to <span className="bento-accent">Senior Data Engineer</span> &amp; <span className="bento-accent">Data Platform Engineer</span> roles.
            </p>
            <p className="bento-sub">Based in San Jose, CA · On-site · Hybrid · Remote</p>
          </div>

          <div className="bento-card bento-light bento-years">
            <p className="bento-eyebrow">Experience</p>
            <p className="bento-big-dark">5+</p>
            <p className="bento-sub">years across e-commerce, insurance &amp; telecom.</p>
          </div>

        </div>
      </div>
    </section>
  )
}
