import { PlayerCard } from '../components/Directory'
import { Filters, matches, Search } from '../components/Fields'
import { clubName } from '../components/Matches'
import { CallToAction, NoMatches, PageBanner } from '../components/Sections'
import { photos } from '../data/photos'
import { players } from '../data/players'
import useListSearch from '../lib/useListSearch'
import usePageTitle from '../lib/usePageTitle'

export default function Players() {
  usePageTitle('Players')
  const { query, setQuery, filter, setFilter } = useListSearch()
  const list = players.filter((p) => (filter === 'All' || filter === `${p.position}s`) && matches(query, p.name, clubName(p.club)))
  return (
    <>
      <PageBanner title="Players" text="Raiders and stoppers on the federation register, with this season’s record." photo={photos.lunge} />
      <section className="section wrap">
        <div className="tools">
          <Search label="Search by player or club" value={query} onChange={setQuery} />
          <Filters label="Filter by position" options={['All', 'Raiders', 'Stoppers']} value={filter} onChange={setFilter} />
        </div>
        <div className="grid">{list.map((p, i) => <PlayerCard key={p.id} player={p} index={i + Math.floor(i / 4)} />)}</div>
        {!list.length && <NoMatches />}
      </section>
      <CallToAction title="Get your player card" text="Register once and keep a record of every match you play." to="/register?type=player" label="Register as a player" />
    </>
  )
}
