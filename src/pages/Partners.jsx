import { PartnerLogo } from '../components/Directory'
import { CallToAction, DirectoryNav, PageBanner } from '../components/Sections'
import { partnerTiers } from '../data/people'
import usePageTitle from '../lib/usePageTitle'

export default function Partners() {
  usePageTitle('Sponsors and partners')
  return (
    <>
      <PageBanner title="Sponsors and partners" text="The organizations that support the sport." />
      <DirectoryNav />
      <div className="section wrap stack">
        {partnerTiers.map((tier) => (
          <section key={tier.title}>
            <h2 className="small" style={{ marginBottom: 18 }}>{tier.title}</h2>
            <div className="grid" style={{ '--min': tier.size === 'large' ? '420px' : '240px' }}>{tier.partners.map((p, i) => <PartnerLogo key={i} partner={p} />)}</div>
          </section>
        ))}
      </div>
      <CallToAction title="Become a partner" text="Put your name on the ground, the jerseys and the stream." to="/contact" label="Talk to us" />
    </>
  )
}
