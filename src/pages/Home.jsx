import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="doc">
      <p className="doc__eyebrow">// README.md</p>
      <h1 className="doc__title">
        Hi, I'm <span className="accent">Tamara Everett</span>.
      </h1>
      <p className="doc__lede">
        I'm a developer who spent eight weeks shipping one small project at a
        time — from static HTML pages to a full-stack blog application — and
        kept every one of them. This portfolio is the changelog.
      </p>

      <div className="doc__cta">
        <Link to="/projects" className="btn btn--primary">
          Browse the projects
        </Link>
        <a
          href="https://github.com/TamaraEverett"
          target="_blank"
          rel="noreferrer"
          className="btn btn--ghost"
        >
          View GitHub
        </a>
      </div>

      <section className="doc__section">
        <h2 className="doc__heading">## Skills</h2>
        <ul className="skills">
          <li>HTML &amp; CSS</li>
          <li>JavaScript (ES6+)</li>
          <li>Python</li>
          <li>Node.js &amp; Express</li>
          <li>Git &amp; GitHub</li>
          <li>Team / collaborative repos</li>
          <li>Responsive design</li>
          <li>Full-stack apps</li>
        </ul>
      </section>

      <section className="doc__section">
        <h2 className="doc__heading">## Elsewhere</h2>
        <ul className="doc__list">
          <li>
            <a href="https://github.com/TamaraEverett" target="_blank" rel="noreferrer">
              GitHub — TamaraEverett
            </a>
          </li>
          <li>
            <a href="https://linkedin.com/in/your-username" target="_blank" rel="noreferrer">
              LinkedIn — add your profile link
            </a>
          </li>
          <li>
            <a href="mailto:you@example.com">add your email</a>
          </li>
        </ul>
      </section>
    </div>
  )
}
