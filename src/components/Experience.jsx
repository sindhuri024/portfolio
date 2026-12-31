import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './Experience.css'

function PipelineFlow({ stages }) {
  return (
    <div className="pipeline-flow">
      {stages.map((stage, i) => (
        <span key={i} className="pf-stage">
          <span className={`pf-node pf-node--${stage.type || 'default'}`}>{stage.label}</span>
          {i < stages.length - 1 && (
            <span className="pf-connector">
              <span className="pf-track" />
              <span className="pf-dot" style={{ animationDelay: `${i * 0.4}s` }} />
              <span className="pf-arrow-head">›</span>
            </span>
          )}
        </span>
      ))}
    </div>
  )
}

const experience = [
  {
    company: 'eBay',
    role: 'Data Engineer',
    period: 'Sep 2025 – Present',
    location: 'San Jose, CA',
    dot: 'cyan',
    current: true,
    metrics: ['26 dashboard routes', '40+ pipelines migrated', '<1 min triage'],
    pipeline: [
      { label: 'UC4', type: 'input' },
      { label: 'DLS / Hive', type: 'data' },
      { label: 'Kylin OLAP', type: 'compute' },
      { label: 'Flink', type: 'stream' },
      { label: 'OpenSearch', type: 'output' },
    ],
    bullets: [
      'Architected and owned the GRO data platform end-to-end — orchestrating UC4-scheduled DLS batch pipelines processing 100M+ daily transactional events stored in Hive/ORC and Parquet formats, Kylin OLAP cube builds aggregating billions of seller, buyer, and inventory records, Flink real-time streams, and OpenSearch clusters powering 26 analytics dashboard routes across seller performance, inventory, and merchandising intelligence.',
      'Engineered gro-mcp, an AI-powered MCP server integrating Claude API with a 7-tool GRO knowledge graph spanning pipeline lineage, cube metadata, and OpenSearch index mappings — eliminated 45+ minutes of manual lineage tracing and pipeline inspection, cutting dashboard triage to under 1 minute and adopted as the team\'s daily diagnostic tool.',
      'Designed and optimized high-throughput Spark (PySpark / Scala) batch pipelines on YARN processing hundreds of millions of rows of transactional, behavioral, and event data daily — applied columnar partitioning strategies on date, site, and category keys with Parquet and ORC compression to slash query latency and reduce HDFS storage footprint across Bronze, Silver, and Gold data layers.',
      'Led zero-downtime migration of 40+ production pipelines from relational Oracle tables to HDFS-backed DataLakeStudio in Avro and Parquet formats across 5+ teams — coordinated full schema mapping, data type reconciliation, cutover sequencing, and row-level validation to achieve zero data loss and zero SLA breaches.',
      'Performed SOX PII compliance audit across 3 critical data bundles spanning transactional and customer datasets, surfacing 20+ violations across email, name, address, and account identifiers — designed view-based remediation paths with column-level masking to enforce data governance without disrupting downstream consumers.',
    ],
  },
  {
    company: 'Farmers Insurance Group',
    role: 'GCP Data Engineer',
    period: 'Jun 2024 – Sep 2025',
    location: 'Los Angeles, CA',
    dot: 'purple',
    metrics: ['SCD Type 2', 'Star & Snowflake schemas', 'GCP-native ETL'],
    pipeline: [
      { label: 'Kafka / APIs', type: 'input' },
      { label: 'GCS', type: 'data' },
      { label: 'Dataproc', type: 'compute' },
      { label: 'BigQuery', type: 'output' },
      { label: 'Snowflake', type: 'output' },
    ],
    bullets: [
      'Built GCP-native ETL/ELT pipelines ingesting millions of insurance records daily — structured policy tables, semi-structured JSON claims payloads, and unstructured documents from Kafka streams, REST APIs, and enterprise apps — landing raw data in GCS (Parquet/Avro) and transforming into analytics-ready BigQuery datasets serving actuarial, compliance, and BI teams.',
      'Implemented SCD Type 2 slowly changing dimension logic for millions of policy and customer records in Snowflake — tracking full historical changes across policy terms, coverage types, and customer attributes to support point-in-time reporting for actuarial analysis and regulatory compliance.',
      'Performance-tuned Scala Spark and PySpark batch jobs processing large volumes of claims and policy data on Cloud Dataproc — optimized partitioning, broadcast joins, and shuffle configurations to significantly reduce job run times; built Spark Streaming pipelines to parse high-throughput Kafka insurance event payloads into structured JSON in near-real-time.',
      'Designed Star and Snowflake dimensional models in Snowflake and BigQuery with fact tables spanning claims, premiums, and policy transactions at millions of rows — optimized query patterns for high-performance BI reporting and instrumented real-time ELK Stack alerting for data drift, pipeline anomalies, and SLA breaches.',
      'Implemented GCS object lifecycle policies to automatically tier cold claims, policy, and audit data to nearline and coldline storage tiers, reducing active storage costs — built automated daily row-count and checksum reconciliation across source databases and BigQuery to catch data quality issues at ingestion before reaching BI dashboards.',
    ],
  },
  {
    company: 'IBM',
    role: 'Data Engineer',
    period: 'Feb 2021 – Dec 2022',
    location: 'Bangalore, India',
    dot: 'default',
    metrics: ['Bell Canada telecom', 'Kafka streaming', 'GCP + BigQuery'],
    pipeline: [
      { label: 'Kafka / Flume', type: 'input' },
      { label: 'HDFS', type: 'data' },
      { label: 'Dataflow / Beam', type: 'compute' },
      { label: 'BigQuery', type: 'output' },
    ],
    bullets: [
      'Built real-time streaming pipelines with Apache Kafka, Spark Streaming, and Apache Flume for Bell Canada\'s national telecom platform — ingesting high-velocity CDRs (call detail records), network events, and subscriber activity data at millions of events per hour into HDFS (ORC/Parquet) and BigQuery, enabling downstream analytics on network performance and subscriber behavior.',
      'Engineered reusable PySpark transformation modules handling deduplication of duplicate CDR records, timestamp normalization across timezones, and subscriber ID masking for PII compliance — standardized across all telecom ingestion pipelines to ensure data consistency at high volumes.',
      'Developed Cloud Dataflow (Apache Beam) and Dataproc batch workflows to structure raw telecom datasets — applied PySpark transformations in Databricks across structured CDR tables and semi-structured network event logs, producing clean Parquet-backed analytics tables in BigQuery at scale.',
      'Built Apache Beam data validation frameworks performing row-level reconciliation of raw source files against BigQuery target tables across millions of records per run — identified data drift and schema mismatches early, tuned SQL queries and GCP billing metrics to reduce cloud infrastructure spend.',
    ],
  },
]

export default function Experience() {
  const [ref, visible] = useScrollAnimation()

  return (
    <section id="experience">
      <div className="container">
        <p className="section-label">05 · Experience</p>
        <h2 className="section-title">Where I've <span>Worked</span></h2>
        <div ref={ref} className={`timeline scroll-reveal ${visible ? 'visible' : ''}`}>
          {experience.map((e, i) => (
            <div
              key={e.company}
              className="timeline-item"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="timeline-left">
                <div className={`timeline-dot dot-${e.dot}${e.current ? ' dot-pulse' : ''}`} />
                {i < experience.length - 1 && <div className="timeline-line" />}
              </div>

              <div className="timeline-card">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-company">{e.company}</h3>
                    <p className="exp-role">{e.role}</p>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-period">{e.period}</span>
                    <span className="exp-location">{e.location}</span>
                  </div>
                </div>

                <div className="exp-metrics">
                  {e.metrics.map(m => (
                    <span key={m} className="exp-metric-badge">{m}</span>
                  ))}
                </div>

                <PipelineFlow stages={e.pipeline} />

                <ul className="exp-bullets">
                  {e.bullets.map(b => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
