import { RESUME } from '../data/resume'

export default function Contact() {
  const { contact, cta, person } = RESUME
  const year = new Date().getFullYear()
  return (
    <>
      <section className="contact" id="contact" aria-labelledby="contact-title">
        <h2 className="section-title" id="contact-title">
          {cta.contact}
        </h2>
        <p className="contact-lead">
          Available for SaaS development, AI automation and product engineering. Reach out through the
          project links below.
        </p>
        <ul className="contact-links">
          {contact.links.map((l) => (
            <li key={l.url}>
              <a className="btn" href={l.url} target="_blank" rel="noopener noreferrer">
                {l.label}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <a className="btn btn-primary" href={`${import.meta.env.BASE_URL}resume.pdf`} download>
              {cta.resume}
            </a>
          </li>
        </ul>
      </section>
      <footer className="site-footer">
        <span>
          © {year} {person.name}. All rights reserved.
        </span>
        <span className="muted">Built with React Three Fiber.</span>
      </footer>
    </>
  )
}
