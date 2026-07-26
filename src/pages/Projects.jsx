import { useMemo, useState } from 'react'
import projects from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const stacks = useMemo(() => {
    const all = new Set(['All'])
    projects.forEach((p) => p.stack.forEach((s) => all.add(s)))
    return Array.from(all)
  }, [])

  const visible =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.stack.includes(filter))

  return (
    <div className="doc">
      <p className="doc__eyebrow">// projects.js</p>
      <h1 className="doc__title">Eight weeks, eight builds.</h1>
      <p className="doc__lede">
        Filter by technology to see how the stack evolved from static pages
        to a full-stack authenticated app.
      </p>

      <div className="filter-bar" role="group" aria-label="Filter projects by technology">
        {stacks.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={'filter-chip' + (filter === s ? ' filter-chip--active' : '')}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="doc__empty">No projects match that filter yet.</p>
      )}
    </div>
  )
}
