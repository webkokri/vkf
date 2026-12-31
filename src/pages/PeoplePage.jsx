import { PersonCard } from '../components/Directory'
import { CallToAction, DirectoryNav, PageBanner } from '../components/Sections'
import { people } from '../data/people'
import usePageTitle from '../lib/usePageTitle'

export default function PeoplePage({ page }) {
  const { title, intro, groups, cta } = people[page]
  usePageTitle(title)
  return (
    <>
      <PageBanner title={title} text={intro} />
      <DirectoryNav />
      <div className="section wrap stack">
        {groups.map((group, g) => (
          <section key={group.title}>
            <h2 className="small" style={{ marginBottom: 22 }}>{group.title}</h2>
            <div className="grid">{group.members.map((p, i) => <PersonCard key={i} person={p} index={i + g} />)}</div>
          </section>
        ))}
      </div>
      <CallToAction {...cta} />
    </>
  )
}
