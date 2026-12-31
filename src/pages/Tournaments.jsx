import { Filters, matches, Search } from '../components/Fields'
import { Fixture } from '../components/Matches'
import { CallToAction, NoMatches, PageBanner } from '../components/Sections'
import { photos } from '../data/photos'
import { tournaments } from '../data/tournaments'
import { isUpcoming } from '../lib/dates'
import useListSearch from '../lib/useListSearch'
import usePageTitle from '../lib/usePageTitle'

export default function Tournaments() {
  usePageTitle('Tournaments')
  const { query, setQuery, filter, setFilter } = useListSearch()
  const list = tournaments.filter((t) => (filter === 'All' || t.ground === filter) && matches(query, t.name))
  const upcoming = list.filter((t) => isUpcoming(t))
  const past = list.filter((t) => !isUpcoming(t))
  return (
    <>
      <PageBanner title="Tournaments" text="Every sanctioned event this season, on open grounds and in indoor arenas." photo={photos.raid} />
      <section className="section wrap">
        <div className="tools">
          <Search label="Search tournaments" value={query} onChange={setQuery} />
          <Filters label="Filter by venue" options={['All', 'Open ground', 'Indoor arena']} value={filter} onChange={setFilter} />
        </div>
        <div className="ruled">{upcoming.map((t) => <Fixture key={t.slug} tournament={t} details />)}</div>
        {!list.length && <NoMatches />}
        {past.length > 0 && (
          <>
            <h2 className="small" style={{ margin: '48px 0 20px' }}>Earlier this season</h2>
            <div className="ruled">{past.map((t) => <Fixture key={t.slug} tournament={t} details />)}</div>
          </>
        )}
      </section>
      <CallToAction title="Host a tournament" text="Apply for sanction, referees and a place on the calendar." to="/contact" label="Apply to host" />
    </>
  )
}
