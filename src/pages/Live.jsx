import { Link } from 'react-router-dom'
import { clubName, scoreText } from '../components/Matches'
import { PageBanner } from '../components/Sections'
import Video from '../components/Video'
import { photos } from '../data/photos'
import { liveMatch } from '../data/results'
import usePageTitle from '../lib/usePageTitle'

export default function Live() {
  usePageTitle('Live')
  if (!liveMatch) {
    return (
      <PageBanner title="No match is live right now" text="Check the fixtures to see when the next one starts." photo={photos.raid}>
        <Link to="/tournaments" className="button primary">See fixtures</Link>
      </PageBanner>
    )
  }
  const { competition, round, clock, home, away, score, embedUrl, commentary, next, raids } = liveMatch
  return (
    <>
      <section className="navy" style={{ padding: '40px 0 56px' }}>
        <div className="wrap">
          <p style={{ marginBottom: 10 }}><span className="tag">Live</span></p>
          <h1 style={{ fontSize: 'clamp(40px, 5vw, 56px)', marginBottom: 22 }}>{competition}, {round.toLowerCase()}</h1>
          <div className="columns" style={{ gap: 24 }}>
            <div style={{ flex: '2 1 560px' }}><Video title="the live stream" photo={photos.raid} embedUrl={embedUrl} large /></div>
            <div className="match-card" style={{ flex: '1 1 320px', justifyContent: 'center', padding: 26 }}>
              <div className="big-score display">
                <div className={score[0] > score[1] ? 'leading' : ''}><span>{clubName(home)}</span><b>{score[0]}</b></div>
                <div className={score[1] > score[0] ? 'leading' : ''}><span>{clubName(away)}</span><b>{score[1]}</b></div>
              </div>
              <p style={{ color: 'var(--muted)' }}>{clock}. {commentary}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section wrap columns">
        <div className="wide">
          <h2 className="small">Raid by raid</h2>
          <p className="muted">Newest first. Times show what is left in the half.</p>
          {raids.map((r) => (
            <div key={r.clock} className="raid"><span className="clock display">{r.clock}</span><div><strong>{clubName(r.club)}</strong><br />{r.text}</div><b className="display">{scoreText(r.score)}</b></div>
          ))}
        </div>
        {next && (
          <div>
            <h2 className="small" style={{ marginBottom: 10 }}>Up next</h2>
            <div className="ruled" style={{ paddingTop: 18 }}>
              <h3>{clubName(next.home)} v {clubName(next.away)}</h3>
              <p className="muted" style={{ marginBottom: 18 }}>{next.label}</p>
              <Link to="/tournaments" className="button primary">See all fixtures</Link>
            </div>
          </div>
        )}
      </section>
    </>
  )
}
