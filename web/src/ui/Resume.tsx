import { RESUME } from '../data/resume'
import { FOCUS_POINTS } from '../data/focusPoints'

const POINT_ORDER = FOCUS_POINTS

if (RESUME.experience.length !== POINT_ORDER.length) {
  console.warn('[Resume] experience count must match FOCUS_POINTS for camera sync')
}

export default function Resume() {
  const { experience, recognition, skills, education, certifications } = RESUME
  const { awards, universityPartnership, internationalLearning, mediaFeature } = recognition

  return (
    <>
      <section className="resume" id="experience" aria-labelledby="experience-title">
        <h2 className="resume-title" id="experience-title">
          Professional Experience
        </h2>
        <ol className="timeline">
          {experience.map((e, i) => (
            <li key={i} className="tl-entry" data-point={POINT_ORDER[i]}>
              <span className="tl-dot" aria-hidden="true" />
              <div className="tl-body">
                <div className="tl-period">{e.period}</div>
                <h3 className="tl-place">{e.position}</h3>
                <div className="tl-role">
                  {e.organization}
                  {e.employment ? ` · ${e.employment}` : ''}
                </div>
                <p className="tl-desc">{e.description}</p>
                {e.overlapNote && <p className="tl-note">{e.overlapNote}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="recog" id="recognition" aria-labelledby="recognition-title">
        <h2 className="section-title" id="recognition-title">
          Recognition
        </h2>
        <div className="recog-grid">
          <article className="card">
            <h3 className="card-title">Awards · {awards.organization}</h3>
            <ul className="plain-list">
              {awards.items.map((a) => (
                <li key={a.title}>
                  {a.title} <span className="muted">— {a.year}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="card">
            <h3 className="card-title">University AI Partnership</h3>
            <p>
              <strong>Position:</strong> {universityPartnership.position}
            </p>
            <p>
              <strong>Organization:</strong> {universityPartnership.organization}
            </p>
            <p>
              <strong>Year:</strong> {universityPartnership.year}
            </p>
            <p className="muted small">{universityPartnership.note}</p>
          </article>

          <article className="card">
            <h3 className="card-title">International Learning Experience</h3>
            <p>
              <strong>Event:</strong> {internationalLearning.event}
            </p>
            <p>
              <strong>Duration:</strong> {internationalLearning.duration}
            </p>
            <p>
              <strong>Location:</strong> {internationalLearning.location}
            </p>
            <p>
              <strong>Organizer:</strong> {internationalLearning.organizer}
            </p>
            <p>
              <strong>Trainer:</strong> {internationalLearning.trainer}
            </p>
            <p>
              <strong>Participants:</strong> {internationalLearning.participants}
            </p>
            <p>
              <strong>Role:</strong> {internationalLearning.role}
            </p>
            <p className="muted small">{internationalLearning.note}</p>
          </article>

          <article className="card">
            <h3 className="card-title">Media Feature</h3>
            <p>
              <strong>Publication:</strong>{' '}
              <a href={mediaFeature.url} target="_blank" rel="noopener noreferrer">
                {mediaFeature.publication}
              </a>{' '}
              · {mediaFeature.date}
            </p>
            <p className="headline">“{mediaFeature.headline}”</p>
            <p>
              <strong>Credited role:</strong> {mediaFeature.credit}
            </p>
            <p className="muted small">{mediaFeature.note}</p>
          </article>
        </div>
      </section>

      <section className="skills" id="skills" aria-labelledby="skills-title">
        <h2 className="section-title" id="skills-title">
          Technical Skills
        </h2>
        <div className="skills-grid">
          {skills.map((g) => (
            <article className="card" key={g.group}>
              <h3 className="card-title">{g.group}</h3>
              <ul className="chips">
                {g.items.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="education" id="education" aria-labelledby="education-title">
        <h2 className="section-title" id="education-title">
          Education &amp; Certifications
        </h2>
        <div className="recog-grid">
          {education.map((ed) => (
            <article className="card" key={ed.institution}>
              <h3 className="card-title">{ed.institution}</h3>
              <p>{ed.qualification}</p>
              <p>
                <strong>Graduation:</strong> {ed.year}
              </p>
              <p className="muted small">{ed.note}</p>
            </article>
          ))}
          {certifications.map((c) => (
            <article className="card" key={c.name}>
              <h3 className="card-title">Certification</h3>
              <p>
                {c.name} — {c.provider} ({c.year})
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
