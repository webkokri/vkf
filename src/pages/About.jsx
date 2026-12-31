import { Link } from 'react-router-dom'
import { Slot } from '../components/Directory'
import { CallToAction, PageBanner, Photo } from '../components/Sections'
import { documents, duties, history, values } from '../data/about'
import { photos } from '../data/photos'
import { site } from '../data/site'
import usePageTitle from '../lib/usePageTitle'

const STEPS = [
  { photo: photos.raid, title: 'The raid', text: 'One raider crosses into the other half and faces the stoppers.' },
  { photo: photos.lunge, title: 'The touch', text: 'The raider tries to touch a stopper and get back home.' },
  { photo: photos.tackle, title: 'The stop', text: 'The defence tries to hold the raider until time runs out.' },
]

export default function About() {
  usePageTitle('About')
  const { president } = site
  return (
    <>
      <PageBanner title="About the federation" text="We are the governing body for kabaddi: the organizations, the clubs and the people who play it." photo={photos.raid}>
        <Link to="/register" className="button primary">Join the federation</Link>
        <Link to="/contact" className="button light">Contact us</Link>
      </PageBanner>

      <section className="section wrap">
        <h2 style={{ marginBottom: 22 }}>What we do</h2>
        <div className="ruled">
          {duties.map((d) => <div key={d.title} className="duty"><h3 className="display">{d.title}</h3><p>{d.text}</p><Link to={d.to} className="text-link">{d.label}</Link></div>)}
        </div>
      </section>

      <section className="section navy">
        <div className="wrap">
          <h2>How a match works</h2>
          <p className="lead muted" style={{ margin: '10px 0 30px' }}>Two teams, one raider at a time, and 30 seconds to score.</p>
          <ol className="steps">
            {STEPS.map((s) => <li key={s.title}><Photo photo={s.photo} /><h3 className="display">{s.title}</h3><p className="muted">{s.text}</p></li>)}
            <li>
              <div className="plus-one display"><b>+1</b><span>to the winner of the raid</span></div>
              <h3 className="display">The score</h3>
              <p className="muted">Get home and the raider scores. Get held and the defence does.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section wrap columns" style={{ alignItems: 'center' }}>
        <div style={{ flex: '1 1 300px', maxWidth: 420 }}><Slot image={president.photo} label="Photo of the president" alt={president.name} ratio="4 / 5" /></div>
        <div className="wide">
          <h2 style={{ marginBottom: 20 }}>A message from the president</h2>
          <p style={{ fontSize: 21, marginBottom: 18 }}>{president.message}</p>
          <p style={{ marginBottom: 26 }}><strong style={{ fontSize: 20 }}>{president.name}</strong><br /><span className="muted">President, {site.name}</span></p>
          <Link to="/organizers" className="button">Meet the whole committee</Link>
        </div>
      </section>

      <section className="section pale">
        <div className="wrap">
          <h2 style={{ marginBottom: 28 }}>Our history</h2>
          <ol className="timeline">{history.map((h) => <li key={h.title}><span className="year display">{h.year}</span><h3>{h.title}</h3><p className="muted">{h.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="section wrap columns">
        <div className="wide">
          <h2 style={{ marginBottom: 20 }}>What we stand for</h2>
          <dl className="ruled">{values.map((v) => <div key={v.title} className="list-item"><dt>{v.title}</dt><dd>{v.text}</dd></div>)}</dl>
        </div>
        <div>
          <h2 style={{ marginBottom: 20 }}>Documents</h2>
          <ul className="ruled">
            {documents.map((d) => (
              <li key={d.title} className="list-item between">
                <strong>{d.title}</strong>
                {d.file
                  ? <a href={d.file} className="text-link" aria-label={`Download the ${d.title.toLowerCase()}`}>Download</a>
                  : <Link to="/contact" className="text-link" aria-label={`Request the ${d.title.toLowerCase()}`}>Request</Link>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction title="Become part of it" text="Affiliate an organization, register a club or sign up as a player." to="/register" label="Start an application" />
    </>
  )
}
