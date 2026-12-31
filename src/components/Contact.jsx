import './Contact.css'

const openTo = [
  'AI Engineer',
  'LLM Applications',
  'Data Platform Engineer',
  'MCP / Agentic Workflows',
  'Senior Data Engineer',
]

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div className="contact-wrapper">
          <h2 className="contact-heading">Let's <span>work together.</span></h2>

          <p className="contact-desc">
            I'm actively looking for my next role in data engineering and AI tooling.
            If you're building something ambitious — I'd love to hear about it.
          </p>

          <div className="contact-availability">
            <span className="avail-dot" />
            <span className="avail-text">Available for new opportunities · Remote / Hybrid / On-site</span>
          </div>

          <div className="contact-socials">
            <a href="tel:+14084791179" className="contact-icon-btn" aria-label="Phone">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
            </a>
            <a href="mailto:sindhumunjila@gmail.com" className="contact-icon-btn" aria-label="Email">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-.9.732-1.636 1.636-1.636h.728L12 11.09l9.636-7.27h.728A1.636 1.636 0 0124 5.457z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/naga-sindhuri-munjila2412" target="_blank" rel="noreferrer" className="contact-icon-btn" aria-label="LinkedIn">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="https://github.com/sindhuri024" target="_blank" rel="noreferrer" className="contact-icon-btn" aria-label="GitHub">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
          </div>

          <div className="contact-open-to">
            <span className="contact-open-label">Open to</span>
            <span className="contact-open-roles">
              {openTo.map((r, i) => (
                <span key={r}>
                  {r}{i < openTo.length - 1 && <span className="contact-open-dot"> · </span>}
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
