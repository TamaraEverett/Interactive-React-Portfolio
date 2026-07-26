import { NavLink } from 'react-router-dom'
import projects from '../data/projects.js'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar__label">EXPLORER</p>
      <ul className="sidebar__tree">
        <li>
          <NavLink to="/" end className="sidebar__item">
            README.md
          </NavLink>
        </li>
        <li>
          <NavLink to="/projects" className="sidebar__item">
            projects/
          </NavLink>
          <ul className="sidebar__subtree">
            {projects.map((p) => (
              <li key={p.slug} className="sidebar__subitem">
                {p.slug}.js
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </aside>
  )
}
