import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './Projects.css'

function FlowDiagram({ nodes }) {
  return (
    <div className="flow-diagram">
      {nodes.map((node, i) => (
        <div key={i} className="flow-row">
          <span className={`flow-node flow-node--${node.type || 'default'}`}>{node.label}</span>
          {i < nodes.length - 1 && <span className="flow-arrow">→</span>}
        </div>
      ))}
    </div>
  )
}

const projects = [
  {
    title: 'GRO Intelligence MCP',
    tag: 'Work Project',
    tagColor: 'work',
    description:
      'An internal MCP server built at eBay that gives AI assistants real-time access to the GRO analytics platform. Reduced dashboard triage from 45 minutes to under 1 minute by surfacing data lineage, pipeline health, and OpenSearch cluster state directly in chat.',
    arch: [
      { label: 'AI Chat', type: 'input' },
      { label: '8 MCP Tools', type: 'ai' },
      { label: 'Kylin · OS · Flink · DLS', type: 'data' },
      { label: 'Diagnosis', type: 'output' },
    ],
    highlights: [
      '8 MCP tools — lineage tracing, cluster health, pipeline chain map',
      '26 dashboard routes mapped via YAML knowledge graph',
      'Upstream blast-radius analysis for any failing pipeline',
      'Triage time: 45 min → <1 min  (deployed to GRO data team)',
    ],
    stack: ['Python', 'FastMCP', 'OpenSearch', 'Apache Kylin', 'Apache Flink', 'Claude AI'],
    github: null,
    demo: null,
  },
  {
    title: 'Pipeline Monitor Agent',
    tag: 'Work Project',
    tagColor: 'work',
    description:
      'An agentic 4-state workflow that autonomously detects DataLakeStudio pipeline failures, fetches task logs, and delivers structured root-cause reports — without human intervention. Runs as a Claude Code skill invokable from the terminal.',
    arch: [
      { label: 'Trigger', type: 'input' },
      { label: 'DLS Workspace', type: 'data' },
      { label: 'Failed Instances', type: 'compute' },
      { label: 'Claude Analysis', type: 'ai' },
      { label: 'Report', type: 'output' },
    ],
    highlights: [
      '4-state agentic loop: workspace → instances → logs → diagnosis',
      'Parallel batch log fetching across all pipelines in a workspace',
      'Self-growing failure-pattern library for recurring errors',
      'Structured reports with root cause, error type & remediation steps',
    ],
    stack: ['Python', 'FastMCP', 'Claude AI', 'DataLakeStudio API', 'Claude Code Skills'],
    github: null,
    demo: null,
  },
]

export default function Projects() {
  const [ref, visible] = useScrollAnimation()

  return (
    <section id="projects">
      <div className="container">
        <p className="section-label">04 · Projects</p>
        <h2 className="section-title">What I've <span>Built</span></h2>
        <div ref={ref} className={`projects-list scroll-reveal ${visible ? 'visible' : ''}`}>
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="project-card"
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="project-header">
                <div>
                  <span className={`project-tag tag-${p.tagColor}`}>{p.tag}</span>
                  <h3 className="project-title">{p.title}</h3>
                </div>
                <div className="project-links">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="project-link">
                      GitHub →
                    </a>
                  )}
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="project-link">
                      Demo →
                    </a>
                  )}
                </div>
              </div>

              <p className="project-desc">{p.description}</p>

              <div className="project-arch-wrap">
                <span className="arch-label">Architecture</span>
                <FlowDiagram nodes={p.arch} />
              </div>

              <ul className="project-highlights">
                {p.highlights.map(h => <li key={h}>{h}</li>)}
              </ul>

              <div className="project-stack">
                {p.stack.map(s => <span key={s}>{s}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
