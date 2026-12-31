import { Link, useParams } from 'react-router-dom'
import { clubName } from '../components/Matches'
import { PageBanner } from '../components/Sections'
import { photos } from '../data/photos'
import { tournaments } from '../data/tournaments'
import { downloadCalendarFile } from '../lib/calendar'
import { clockTime, longDate, longRange } from '../lib/dates'
import usePageTitle from '../lib/usePageTitle'
import NotFound from './NotFound'

export default function TournamentDetail() {
  const { slug } = useParams()
  const t = tournaments.find((item) => item.slug === slug)
  usePageTitle(t?.name ?? 'Page not found')
  if (!t) return <NotFound />
  const facts = [['Dates', longRange(t.start, t.end)], ['First match', clockTime(t.startTime)], ['Ground', t.ground], ['Venue', t.venue], ['Entries', t.entries]]
  return (
    <>
      <PageBanner title={t.name} text={t.summary} photo={photos.dust}>
        <Link to="/contact" className="button primary">Enter your club</Link>
        <button type="button" className="button light" onClick={() => downloadCalendarFile(t)}>Add to calendar</button>
        <Link to="/tournaments" className="button light">All tournaments</Link>
      </PageBanner>
      <section className="section wrap">
        <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt className="muted">{k}</dt><dd>{v}</dd></div>)}</dl>
        <h2 className="small" style={{ marginBottom: 22 }}>Schedule</h2>
        {t.schedule ? (
          <div className="columns" style={{ marginBottom: 56 }}>
            {t.schedule.map((day) => (
              <div key={day.date}>
                <h3 className="display day">{longDate(day.date, { weekday: true, year: false })}</h3>
                {day.items.map(([time, text]) => <div key={time} className="slot-time"><strong>{time}</strong><span>{text}</span></div>)}
              </div>
            ))}
          </div>
        ) : <p className="lead" style={{ marginBottom: 56 }}>The schedule will be posted closer to the event.</p>}
        <h2 className="small" style={{ marginBottom: 10 }}>Clubs entered</h2>
        {t.clubs ? (
          <ul className="ruled grid" style={{ '--min': '240px', gap: '0 28px' }}>{t.clubs.map((id) => <li key={id} className="list-item"><strong>{clubName(id)}</strong></li>)}</ul>
        ) : <p className="lead">Entries have not been confirmed yet.</p>}
        <div className="more"><Link to="/clubs" className="button">View all clubs</Link></div>
      </section>
    </>
  )
}
