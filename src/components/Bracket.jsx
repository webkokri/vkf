import { Link } from 'react-router-dom'
import { bracket } from '../data/results'
import { clubName } from './Matches'

function Tie({ tie, status = 'done' }) {
  const winner = status === 'done' ? (tie.score[0] > tie.score[1] ? 0 : 1) : null
  return (
    <div className={`tie ${status}`}>
      {status === 'live' && <div className="note"><span>Live now</span><Link to="/live">Watch</Link></div>}
      {status === 'next' && <div className="note">Next match</div>}
      {[tie.home, tie.away].map((club, i) => (
        <div key={club} className={winner === i ? 'side won' : 'side'}>
          <span>{clubName(club)}</span><b className="display">{tie.score ? tie.score[i] : '–'}</b>
        </div>
      ))}
    </div>
  )
}

function Round({ title, text, align = '', children }) {
  return (
    <div className="round">
      <div className="round-head"><h3 className="display">{title}</h3><p className="fine muted">{text}</p></div>
      <div className={`round-body ${align}`}>{children}</div>
    </div>
  )
}

function Wire({ path }) {
  return (
    <div className="wire" aria-hidden="true">
      <svg viewBox="0 0 44 100" preserveAspectRatio="none">
        <path d={path} fill="none" stroke="#7a8198" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}

function Trophy() {
  return (
    <svg width="118" height="132" viewBox="0 0 118 132" aria-hidden="true">
      <path d="M30 18H10c0 28 10 42 28 44M88 18h20c0 28-10 42-28 44" fill="none" stroke="#fff" strokeWidth="7" />
      <path d="M27 6h64v34c0 26-13 42-32 42S27 66 27 40z" fill="#fff" />
      <path d="M66 6h25v34c0 26-13 42-32 42 9-6 13-20 13-42 0-14-2-25-6-34zM52 80h14v20H52z" fill="#c3c7d3" />
      <path d="M36 100h46v10H36z" fill="#fff" />
      <path d="M28 110h62v16H28z" fill="#c8102e" />
      <circle cx="55" cy="40" r="13" fill="none" stroke="#c8102e" strokeWidth="4" />
      <path d="M42 40h9M59 40h9" stroke="#c8102e" strokeWidth="4" />
    </svg>
  )
}

export default function Bracket() {
  return (
    <section className="navy section">
      <div className="wrap">
        <div className="head">
          <div><h2>Road to the final</h2><p className="muted">{bracket.intro}</p></div>
          <Link to="/results" className="button light">View all results</Link>
        </div>
        <div className="bracket">
          <Round title="Quarter-finals" text={bracket.quarterFinalDates}>
            {bracket.quarterFinals.map((tie) => <Tie key={tie.home} tie={tie} />)}
          </Round>
          <Wire path="M0 11H22V37H0M22 24H44M0 63H22V89H0M22 76H44" />
          <Round title="Semi-finals" text="Two matches" align="around">
            {bracket.semiFinals.map((tie) => <Tie key={tie.home} tie={tie} status={tie.status} />)}
          </Round>
          <Wire path="M0 25H22V75H0M22 50H44" />
          <Round title="Final" text="One match for the cup" align="center">
            <div className="final-card">
              <Trophy />
              <p>{bracket.finalists[0]}<span>plays</span>{bracket.finalists[1]}</p>
            </div>
          </Round>
        </div>
      </div>
    </section>
  )
}
