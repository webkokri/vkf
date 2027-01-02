import { Link } from 'react-router-dom'
import { footerNav, site } from '../data/site'
import useForm from '../lib/useForm'
import { Field } from './Fields'

export default function Footer() {
  const { onSubmit, sending, status } = useForm('match-alerts', 'You are on the list.')
  return (
    <footer className="footer navy">
      <div className="wrap">
        <div className="footer-top">
          <div className="alerts">
            <h2 className="small">Get match alerts</h2>
            <p className="muted">An email when a tournament goes live or a result is confirmed.</p>
            <form className="form" onSubmit={onSubmit}>
              <Field label="Email address" name="email" type="email" autoComplete="email" required idPrefix="alerts" />
              <button type="submit" className="button primary large" disabled={sending}>Subscribe</button>
            </form>
            <p role="status" className={status.error ? 'status error' : 'status'}>{status.text}</p>
          </div>
          <div className="contact">
            <img className="footer-logo" src={site.logo} width="120" height="120" alt={`${site.name} logo`} loading="lazy" />
            <h3>Contact</h3>
            <p className="muted">{site.address}<br />{site.phone}<br />{site.email}</p>
          </div>
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3>{group.title}</h3>
              {group.links.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
            </nav>
          ))}
        </div>
        <div className="footer-end muted">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Photos: {site.photoCredits}</span>
        </div>
      </div>
    </footer>
  )
}
