import { useScrollAnimation } from '../hooks/useScrollAnimation'
import './GitHubStats.css'

const USERNAME = 'sindhuri024'
const API = 'https://github-readme-stats.vercel.app/api'
const THEME = 'hide_border=true&bg_color=0d1424&title_color=38bdf8&icon_color=a855f7&text_color=94a3b8'

export default function GitHubStats() {
  const [ref, visible] = useScrollAnimation()

  return (
    <section id="github">
      <div className="container">
        <p className="section-label">05 · GitHub</p>
        <h2 className="section-title">Open Source <span>Work</span></h2>
        <div ref={ref} className={`github-wrap scroll-reveal ${visible ? 'visible' : ''}`}>
          <div className="github-stats-row">
            <img
              className="gh-img"
              src={`${API}?username=${USERNAME}&show_icons=true&${THEME}&hide=contribs&count_private=false`}
              alt="GitHub Stats"
              loading="lazy"
            />
            <img
              className="gh-img"
              src={`${API}/top-langs/?username=${USERNAME}&layout=compact&${THEME}&langs_count=8`}
              alt="Top Languages"
              loading="lazy"
            />
          </div>
          <div className="github-repos-wrap">
            <p className="repos-label">Featured Repository</p>
            <div className="repos-row">
              <a
                href={`https://github.com/${USERNAME}/datacop-mcp`}
                target="_blank"
                rel="noreferrer"
                className="repo-link"
              >
                <img
                  className="repo-pin-img"
                  src={`${API}/pin/?username=${USERNAME}&repo=datacop-mcp&${THEME}`}
                  alt="datacop-mcp"
                  loading="lazy"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
