import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { mainNav, site } from '../data/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="wrap">
        <Link to="/" className="brand">
          <img src="/favicon.svg" width="52" height="52" alt="" />
          <span>
            <span className="display">{site.name}</span>
            <span lang="pa">{site.namePunjabi}</span>
          </span>
        </Link>
        <button type="button" className="button menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <div id="menu" className={open ? 'menu open' : 'menu'}>
          <nav aria-label="Main" className="main-nav">
            {mainNav.map((item) => (
              <NavLink key={item.to} to={item.to}>{item.label}</NavLink>
            ))}
          </nav>
          <Link to="/register" className="button primary">Register a club</Link>
        </div>
      </div>
    </header>
  )
}
