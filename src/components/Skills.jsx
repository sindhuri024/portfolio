import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './Skills.css'

const skillGroups = [
  {
    category: 'AI & GenAI Tooling',
    icon: '🤖',
    color: '#4f46e5',
    featured: true,
    badge: 'Currently Building',
    skills: [
      { name: 'Model Context Protocol (MCP)',    primary: true  },
      { name: 'Claude API',                       primary: true  },
      { name: 'FastMCP',                          primary: true  },
      { name: 'Agentic Workflows',                primary: true  },
      { name: 'Anthropic SDK',                    primary: false },
      { name: 'Natural Language → SQL',           primary: false },
      { name: 'LLM-powered Analytics',            primary: false },
      { name: 'Prompt Engineering',               primary: false },
      { name: 'AI-powered Root Cause Analysis',   primary: false },
      { name: 'GenAI-accelerated Development',    primary: false },
    ],
  },
  {
    category: 'Big Data & Distributed Processing',
    icon: '⚡',
    color: '#f59e0b',
    wide: true,
    badge: 'At Scale · 100M+ rows/day',
    skills: [
      { name: 'Apache Spark (PySpark / Scala)',   primary: true  },
      { name: 'Apache Flink',                     primary: true  },
      { name: 'Apache Kafka',                     primary: true  },
      { name: 'Hadoop / HDFS',                    primary: true  },
      { name: 'Apache Hive / HQL',                primary: true  },
      { name: 'Apache Beam',                      primary: true  },
      { name: 'Spark SQL',                        primary: false },
      { name: 'Spark Streaming',                  primary: false },
      { name: 'Apache Kylin (OLAP)',              primary: false },
      { name: 'Apache Flume',                     primary: false },
      { name: 'Apache Sqoop',                     primary: false },
      { name: 'YARN',                             primary: false },
      { name: 'DataLakeStudio (DLS)',             primary: false },
    ],
  },
  {
    category: 'Languages',
    icon: '👩‍💻',
    color: '#10b981',
    skills: [
      { name: 'Python',                primary: true  },
      { name: 'Scala',                 primary: true  },
      { name: 'SQL',                   primary: true  },
      { name: 'Java',                  primary: false },
      { name: 'HQL (Hive)',            primary: false },
      { name: 'Bash / Unix Shell',     primary: false },
    ],
  },
  {
    category: 'Cloud Platforms',
    icon: '☁️',
    color: '#0ea5e9',
    skills: [
      { name: 'GCP — BigQuery, Dataflow, Dataproc, Composer, GCS', primary: true  },
      { name: 'AWS — S3, Glue, EMR, Redshift, Lambda, Athena',     primary: true  },
      { name: 'Azure — Databricks, ADF, ADLS Gen2, Synapse',       primary: true  },
      { name: 'Terraform',             primary: false },
      { name: 'Kubernetes (GKE)',      primary: false },
      { name: 'Docker',                primary: false },
      { name: 'Cloud IAM / VPC',       primary: false },
    ],
  },
  {
    category: 'Data Formats & Table Formats',
    icon: '📦',
    color: '#8b5cf6',
    skills: [
      { name: 'Apache Iceberg',        primary: true  },
      { name: 'Delta Lake',            primary: true  },
      { name: 'Parquet',               primary: true  },
      { name: 'ORC',                   primary: false },
      { name: 'Avro',                  primary: false },
      { name: 'JSON / CSV',            primary: false },
      { name: 'Medallion Architecture (Bronze/Silver/Gold)', primary: false },
    ],
  },
  {
    category: 'Data Warehouses & Search',
    icon: '🗄️',
    color: '#ec4899',
    skills: [
      { name: 'Snowflake',             primary: true  },
      { name: 'BigQuery',              primary: true  },
      { name: 'Redshift',              primary: true  },
      { name: 'OpenSearch / Elasticsearch', primary: false },
      { name: 'Oracle',                primary: false },
      { name: 'MySQL',                 primary: false },
      { name: 'DuckDB',                primary: false },
    ],
  },
  {
    category: 'Orchestration & DevOps',
    icon: '⚙️',
    color: '#64748b',
    skills: [
      { name: 'Apache Airflow',        primary: true  },
      { name: 'CI/CD',                 primary: true  },
      { name: 'UC4 / AutoSys',         primary: false },
      { name: 'Jenkins',               primary: false },
      { name: 'Docker',                primary: false },
      { name: 'Kubernetes',            primary: false },
      { name: 'Git',                   primary: false },
      { name: 'Unit Testing',          primary: false },
      { name: 'GitHub Actions',        primary: false },
    ],
  },
  {
    category: 'Data Modeling & Analytics',
    icon: '📐',
    color: '#14b8a6',
    skills: [
      { name: 'Dimensional Modeling',              primary: true  },
      { name: 'Star & Snowflake Schemas',          primary: true  },
      { name: 'SCD Type 2',                        primary: true  },
      { name: 'Analytics Lifecycle',               primary: false },
      { name: 'Metric Definition & Product Impact',primary: false },
      { name: 'Data Lineage',                      primary: false },
      { name: 'Grafana / Kibana / Tableau',        primary: false },
      { name: 'SOX / PII Compliance',              primary: false },
    ],
  },
]

export default function Skills() {
  const [ref, visible] = useScrollAnimation()

  return (
    <section id="skills">
      <div className="container">
        <p className="section-label">03 · Skills</p>
        <h2 className="section-title">Tech <span>Stack</span></h2>
        <div ref={ref} className={`skills-grid scroll-reveal ${visible ? 'visible' : ''}`}>
          {skillGroups.map((group, i) => (
            <div
              key={group.category}
              className={`skill-group ${group.featured ? 'skill-group--featured' : ''} ${group.wide ? 'skill-group--wide' : ''}`}
              style={{ '--group-color': group.color, transitionDelay: `${i * 0.07}s` }}
            >
              <h3 className="skill-category">
                <span className="skill-icon">{group.icon}</span>
                {group.category}
                {group.badge && <span className="skill-badge">{group.badge}</span>}
              </h3>
              <div className="skill-tags">
                {group.skills.map(s => (
                  <span key={s.name} className={`skill-tag ${s.primary ? 'skill-tag--primary' : ''}`}>
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
