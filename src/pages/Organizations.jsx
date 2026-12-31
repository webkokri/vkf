import { OrganizationCard } from '../components/Directory'
import { Filters, matches, Search } from '../components/Fields'
import { CallToAction, DirectoryNav, NoMatches, PageBanner } from '../components/Sections'
import { organizations } from '../data/organizations'
import { photos } from '../data/photos'
import useListSearch from '../lib/useListSearch'
import usePageTitle from '../lib/usePageTitle'

const TYPES = ['All', ...new Set(organizations.map((o) => o.type))]

export default function Organizations() {
  usePageTitle('Member organizations')
  const { query, setQuery, filter, setFilter } = useListSearch()
  const list = organizations.filter((o) => (filter === 'All' || o.type === filter) && matches(query, o.name))
  return (
    <>
      <PageBanner title="Member organizations" text="Associations and boards that run kabaddi under the federation." photo={photos.dust} />
      <DirectoryNav />
      <section className="section wrap">
        <div className="tools">
          <Search label="Search organizations" value={query} onChange={setQuery} />
          <Filters label="Filter by type" options={TYPES} value={filter} onChange={setFilter} />
        </div>
        <div className="grid one-up">{list.map((o) => <OrganizationCard key={o.id} organization={o} outlined />)}</div>
        {!list.length && <NoMatches />}
      </section>
      <CallToAction title="Affiliate your organization" text="Bring your association and its clubs under one register." to="/register?type=organization" label="Start an application" />
    </>
  )
}
