import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'README.md' },
  { to: '/projects', label: 'projects.js' },
]

export default function TabBar() {
  return (
    <header className="tab-bar">
      <div className="tab-bar__dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <nav className="tab-bar__tabs" aria-label="Primary navigation">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end
            className={({ isActive }) =>
              'tab' + (isActive ? ' tab--active' : '')
            }
          >
            <span className="tab__dot" aria-hidden="true" />
            {tab.label}
          </NavLink>
        ))}
      </nav>
      <div className="tab-bar__meta">
        <a
          href="https://github.com/TamaraEverett"
          target="_blank"
          rel="noreferrer"
          className="tab-bar__link"
        >
          github.com/TamaraEverett
        </a>
      </div>
    </header>
  )
}
