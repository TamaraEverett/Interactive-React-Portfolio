export default function ProjectCard({ project }) {
  const { week, title, stack, summary, repoUrl, liveUrl } = project
  return (
    <article className="card">
      <div className="card__head">
        <span className="card__week">week {String(week).padStart(2, '0')}</span>
        <div className="card__stack">
          {stack.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>
      </div>
      <h3 className="card__title">{title}</h3>
      <p className="card__summary">{summary}</p>
      <div className="card__links">
        <a href={repoUrl} target="_blank" rel="noreferrer" className="card__link">
          View code →
        </a>
        {liveUrl ? (
          <a href={liveUrl} target="_blank" rel="noreferrer" className="card__link">
            Live demo →
          </a>
        ) : null}
      </div>
    </article>
  )
}
