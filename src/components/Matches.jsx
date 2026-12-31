import { Link } from 'react-router-dom'
import { clubById } from '../data/clubs'
import { liveMatch } from '../data/results'
import { downloadCalendarFile } from '../lib/calendar'
import { clockTime, dateRange, shortDate } from '../lib/dates'

export const clubName = (id) => clubById[id]?.name ?? id
export const scoreText = (score) => `${score[0]} – ${score[1]}`

function When({ tournament }) {
  const { days, month } = dateRange(tournament.start, tournament.end)
  return <p className="when display"><b>{days}</b> <span>{month}</span></p>
}

export function Fixture({ tournament, details = false }) {
  const to = `/tournaments/${tournament.slug}`
  return (
    <article className="fixture">
      <When tournament={tournament} />
      <div className="what">
        <h3><Link to={to} className="plain-link">{tournament.name}</Link></h3>
        <p className="card-text">Starts {clockTime(tournament.startTime)}</p>
      </div>
      <p className="where"><strong>{tournament.ground}</strong><br /><span className="muted">{tournament.entries}</span></p>
      {details && <Link to={to} className="button primary" aria-label={`${tournament.name} details`}>Details</Link>}
      <button type="button" className="button" aria-label={`Add ${tournament.name} to your calendar`} onClick={() => downloadCalendarFile(tournament)}>Add to calendar</button>
    </article>
  )
}

export function FixtureSummary({ tournament }) {
  return (
    <article className="fixture">
      <When tournament={tournament} />
      <div className="what">
        <h3><Link to={`/tournaments/${tournament.slug}`} className="plain-link">{tournament.name}</Link></h3>
        <p className="muted">{tournament.ground}, {tournament.entries.toLowerCase()}</p>
      </div>
    </article>
  )
}

export function Result({ result }) {
  return (
    <article className="result">
      <p className="fine muted">{result.competition}, {result.round.toLowerCase()}, {shortDate(result.date)}</p>
      <div className="teams">
        <span>{clubName(result.home)}</span>
        <b className="display">{scoreText(result.score)}</b>
        <span>{clubName(result.away)}</span>
      </div>
    </article>
  )
}

export function LiveBar() {
  if (!liveMatch) return null
  return (
    <section aria-label="Live match" className="live-bar red">
      <div className="wrap">
        <div className="what">
          <span className="tag">Live</span>
          <span><strong>{liveMatch.competition}, {liveMatch.round.toLowerCase()}</strong><br />{liveMatch.clock}</span>
        </div>
        <div className="score display">
          <span>{clubName(liveMatch.home)}</span><b>{scoreText(liveMatch.score)}</b><span>{clubName(liveMatch.away)}</span>
        </div>
        <Link to="/live" className="text-link">Open the stream</Link>
      </div>
    </section>
  )
}
