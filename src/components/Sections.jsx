import { Link, NavLink } from 'react-router-dom'
import { directoryNav } from '../data/site'

export function Photo({ photo, className = '', alt, style }) {
  return (
    <img
      src={photo.src}
      alt={alt ?? photo.alt}
      className={`${className}${photo.gray ? ' gray' : ''}`}
      style={{ objectPosition: photo.position, ...style }}
    />
  )
}

export function PageBanner({ title, text, photo, children }) {
  return (
    <section className="banner navy">
      <div className="banner-text">
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        {children && <div className="row">{children}</div>}
      </div>
      {photo && <div className="curve"><Photo photo={photo} /></div>}
    </section>
  )
}

export function SectionHead({ title, text, children }) {
  return (
    <div className="head">
      <div>
        <h2>{title}</h2>
        {text && <p className="lead muted">{text}</p>}
      </div>
      {children}
    </div>
  )
}

export function CallToAction({ title, text, to, label }) {
  return (
    <section className="cta red">
      <div className="wrap">
        <div><h2 className="small">{title}</h2><p>{text}</p></div>
        <Link to={to} className="button light">{label}</Link>
      </div>
    </section>
  )
}

export function DirectoryNav() {
  return (
    <nav aria-label="Directory" className="directory-nav">
      <div className="wrap">
        {directoryNav.map((item) => <NavLink key={item.to} to={item.to}>{item.label}</NavLink>)}
      </div>
    </nav>
  )
}

export function NoMatches({ children = 'Nothing matches. Try another name or choose All.' }) {
  return <p className="lead">{children}</p>
}
