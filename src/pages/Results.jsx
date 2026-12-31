import { useState } from 'react'
import { Filters } from '../components/Fields'
import { clubName, Result } from '../components/Matches'
import { PageBanner } from '../components/Sections'
import { photos } from '../data/photos'
import { league, results } from '../data/results'
import { standings } from '../lib/standings'
import usePageTitle from '../lib/usePageTitle'

const COMPETITIONS = ['All', ...new Set(results.map((r) => r.competition))]
const TABLE = standings(results.filter((r) => r.competition === league.name), league)
const signed = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0')

export default function Results() {
  usePageTitle('Results')
  const [competition, setCompetition] = useState('All')
  const list = results.filter((r) => competition === 'All' || r.competition === competition)
  return (
    <>
      <PageBanner title="Results" text="Confirmed scores and league standings from across the season." photo={photos.jersey} />
      <section className="section wrap">
        <div className="tools"><Filters label="Filter by competition" options={COMPETITIONS} value={competition} onChange={setCompetition} /></div>
        <div className="columns">
          <div className="wide ruled">{list.map((r) => <Result key={r.home + r.date + r.away} result={r} />)}</div>
          <div>
            <h2 className="small" style={{ marginBottom: 14 }}>{league.name}</h2>
            <div className="table-scroll">
              <table>
                <thead><tr>{['Club', 'Played', 'Won', 'Drawn', 'Lost', 'Diff.', 'Points'].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {TABLE.map((r) => (
                    <tr key={r.club}>
                      <th scope="row">{clubName(r.club)}</th><td>{r.played}</td><td>{r.won}</td><td>{r.drawn}</td><td>{r.lost}</td><td>{signed(r.diff)}</td><td><strong>{r.points}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="muted" style={{ marginTop: 12 }}>Points: {league.win} for a win, {league.draw} for a draw.</p>
          </div>
        </div>
      </section>
    </>
  )
}
