import { ClubTile } from '../components/Directory'
import { Filters, matches, Search } from '../components/Fields'
import { CallToAction, DirectoryNav, NoMatches, PageBanner } from '../components/Sections'
import { clubs } from '../data/clubs'
import { organizationById, organizations } from '../data/organizations'
import { photos } from '../data/photos'
import useListSearch from '../lib/useListSearch'
import usePageTitle from '../lib/usePageTitle'

const OPTIONS = ['All', ...organizations.filter((o) => clubs.some((c) => c.organization === o.id)).map((o) => o.shortName)]

export default function Clubs() {
  usePageTitle('Clubs')
  const { query, setQuery, filter, setFilter } = useListSearch()
  const list = clubs.filter((c) => (filter === 'All' || organizationById[c.organization]?.shortName === filter) && matches(query, c.name))
  return (
    <>
      <PageBanner title="Clubs" text="Affiliated clubs that can enter sanctioned tournaments." photo={photos.hold} />
      <DirectoryNav />
      <section className="section wrap">
        <div className="tools">
          <Search label="Search clubs" value={query} onChange={setQuery} />
          <Filters label="Filter by organization" options={OPTIONS} value={filter} onChange={setFilter} />
        </div>
        <div className="grid" style={{ '--min': '170px' }}>{list.map((c, i) => <ClubTile key={c.id} club={c} index={i} />)}</div>
        {!list.length && <NoMatches />}
      </section>
      <CallToAction title="Affiliate your club" text="Enter tournaments, register players and apply to host." to="/register?type=club" label="Register a club" />
    </>
  )
}
