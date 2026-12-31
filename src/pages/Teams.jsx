import { TeamCard } from '../components/Directory'
import { CallToAction, DirectoryNav, PageBanner } from '../components/Sections'
import { teams } from '../data/people'
import { photos } from '../data/photos'
import usePageTitle from '../lib/usePageTitle'

export default function Teams() {
  usePageTitle('Teams')
  return (
    <>
      <PageBanner title="Teams" text="The squads that represent the federation." photo={photos.jersey} />
      <DirectoryNav />
      <section className="section wrap">
        <div className="grid one-up" style={{ '--min': '340px' }}>{teams.map((t, i) => <TeamCard key={t.name} team={t} index={i} />)}</div>
      </section>
      <CallToAction title="Trials" text="Dates and entry details for the under-21 squads." to="/tournaments/under-21-trials" label="See trial dates" />
    </>
  )
}
