import { useState } from 'react'

const links = ['about', 'experience', 'skills', 'projects', 'golf', 'contact']

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav id="navbar">
      <a href="#hero" className="nav-logo">Sunil Ramaiah</a>
      <ul className={`nav-links${open ? ' open' : ''}`}>
        {links.map(id => (
          <li key={id}>
            <a href={`#${id}`} onClick={() => setOpen(false)}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          </li>
        ))}
      </ul>
      <button
        className={`hamburger${open ? ' open' : ''}`}
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}
