import { useEffect, useState, type Ref } from 'react'
import { RESUME, type Project } from '../data/resume'

function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <>
      <div className="wk-detail-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="wk-detail"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wk-detail-title"
      >
        <button className="wk-detail-close" onClick={onClose} aria-label="Close project details">
          ✕
        </button>
        <article className="wk-detail-article">
          <header className="wk-detail-head">
            <span className="wk-card-no">
              {project.no} · {project.category}
            </span>
            <h3 className="wk-detail-title" id="wk-detail-title">
              {project.name}
            </h3>
            <div className="wk-detail-sub">{project.tagline}</div>
            <div className="wk-detail-tags">
              {project.tags.map((t) => (
                <span key={t} className="wk-badge">
                  {t}
                </span>
              ))}
            </div>
          </header>
          <p className="wk-detail-desc">{project.overview}</p>
          {project.capabilities.length > 0 && (
            <>
              <h4 className="wk-detail-h">Key capabilities</h4>
              <ul className="wk-md-list">
                {project.capabilities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </>
          )}
          <h4 className="wk-detail-h">Technology</h4>
          <ul className="chips">
            {project.technology.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          {project.note && <p className="muted small">{project.note}</p>}
          {project.url && (
            <a className="wk-detail-link" href={project.url} target="_blank" rel="noopener noreferrer">
              Visit live site <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          )}
        </article>
      </div>
    </>
  )
}

export default function Works({ innerRef }: { innerRef: Ref<HTMLElement> }) {
  const projects = RESUME.projects
  const [active, setActive] = useState<Project | null>(null)

  return (
    <section className="works" id="projects" aria-labelledby="works-title" ref={innerRef}>
      <div className="works-inner">
        <h2 className="section-title" id="works-title">
          Selected Projects
        </h2>
        <div className="wk-grid">
          {projects.map((p) => (
            <article className="wk-card" key={p.id}>
              <span className="wk-card-no">
                {p.no} · {p.category}
              </span>
              <h3 className="wk-card-title">{p.name}</h3>
              <p className="wk-card-tagline">{p.tagline}</p>
              <div className="wk-card-tags">
                {p.technology.slice(0, 4).map((t) => (
                  <span key={t} className="wk-line-tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="wk-card-actions">
                <button className="btn btn-small" onClick={() => setActive(p)} aria-haspopup="dialog">
                  View details<span className="visually-hidden"> for {p.name}</span>
                </button>
                {p.url && (
                  <a className="btn btn-small" href={p.url} target="_blank" rel="noopener noreferrer">
                    Live site<span className="visually-hidden"> for {p.name} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      {active && <ProjectDetail project={active} onClose={() => setActive(null)} />}
    </section>
  )
}
