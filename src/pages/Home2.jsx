import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ClubRow, OrganizationCard, PartnerLogo, PersonCard } from '../components/Directory'
import { Field, Filters, matches } from '../components/Fields'
import { clubName, FixtureSummary, scoreText } from '../components/Matches'
import { CallToAction, Photo, SectionHead } from '../components/Sections'
import { services } from '../data/about'
import { clubs } from '../data/clubs'
import { news } from '../data/news'
import { organizationById, organizations } from '../data/organizations'
import { partnerTiers, people } from '../data/people'
import { photos } from '../data/photos'
import { players } from '../data/players'
import { liveMatch } from '../data/results'
import { tournaments } from '../data/tournaments'
import { isUpcoming, longDate } from '../lib/dates'
import usePageTitle from '../lib/usePageTitle'

const DIRECTORY = {
  Organizations: { to: '/organizations', items: organizations.map((o) => ({ name: o.name, detail: o.type })) },
  Clubs: { to: '/clubs', items: clubs.map((c) => ({ name: c.name, detail: organizationById[c.organization]?.name })) },
  Players: { to: '/players', items: players.map((p) => ({ name: p.name, detail: clubName(p.club) })) },
}

const LEVELS = [
  { title: 'Federation', text: 'Governs the sport, sanctions tournaments and trains officials.', to: '/organizers', label: 'See the committee' },
  { title: 'Member organizations', text: 'Run kabaddi in a region, a school system or a service.', to: '/organizations', label: 'See organizations' },
  { title: 'Clubs', text: 'Join through their organization and enter teams.', to: '/clubs', label: 'See clubs' },
  { title: 'Teams and players', text: 'Hold a player card and compete in sanctioned matches.', to: '/players', label: 'See players' },
]

function Finder() {
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState('Organizations')
  const { to, items } = DIRECTORY[kind]
  const found = items.filter((item) => matches(query, item.name, item.detail)).slice(0, 4)
  return (
    <div className="finder">
      <div className="tools">
        <Field label="Find a member" name="member" type="search" placeholder="Type a name" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Filters label="Choose what to search" options={Object.keys(DIRECTORY)} value={kind} onChange={setKind} />
      </div>
      <ul aria-live="polite">
        {found.map((item) => (
          <li key={item.name}>
            <Link to={`${to}?q=${encodeURIComponent(item.name)}`}><strong>{item.name}</strong><span className="muted">{item.detail}</span></Link>
          </li>
        ))}
        {!found.length && <li>No member with that name. Check the spelling or try another list.</li>}
      </ul>
    </div>
  )
}

export default function Home2() {
  usePageTitle()
  const upcoming = tournaments.filter((t) => isUpcoming(t)).slice(0, 3)
  const [president, , secretary] = people.organizers.groups[0].members
  const leaders = [president, secretary, people.referees.groups[0].members[0], people.coaches.groups[0].members[0]]
  const lead = news[0]

  return (
    <>
      <section className="photo-hero navy">
        <div className="photo"><Photo photo={photos.raid} /></div>
        <div className="wrap">
          <h1>The governing body for kabaddi organizations and clubs</h1>
          <p className="lead">We affiliate associations and clubs, register their players, and sanction the tournaments they compete in.</p>
          <div className="row">
            <Link to="/register?type=organization" className="button primary large">Affiliate your organization</Link>
            <Link to="/register?type=club" className="button light large">Register a club</Link>
          </div>
          <Finder />
        </div>
      </section>

      <section className="section wrap">
        <SectionHead title="How the federation works" text="Every player belongs to a club, every club to an organization, and every organization to the federation." />
        <ol className="levels">
          {LEVELS.map((level, i) => (
            <li key={level.title} style={{ '--i': i }}>
              <h3 className="display">{level.title}</h3><p>{level.text}</p><Link to={level.to}>{level.label}</Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="section pale">
        <div className="wrap">
          <SectionHead title="Member organizations" text="Associations and boards that run kabaddi under the federation.">
            <Link to="/organizations" className="button">View all organizations</Link>
          </SectionHead>
          <div className="grid one-up">{organizations.slice(0, 6).map((o) => <OrganizationCard key={o.id} organization={o} />)}</div>
        </div>
      </section>

      <section className="section wrap">
        <SectionHead title="Club register" text="Which organization each club belongs to, and whether its affiliation is current.">
          <Link to="/clubs" className="button">View all clubs</Link>
        </SectionHead>
        <div className="ruled grid one-up" style={{ '--min': '420px', gap: '0 48px' }}>
          {clubs.slice(0, 8).map((c, i) => <ClubRow key={c.id} club={c} index={i} />)}
        </div>
      </section>

      <section className="section red">
        <div className="wrap">
          <SectionHead title="Services for members" />
          <div className="grid one-up" style={{ gap: '34px 40px' }}>
            {services.map((s) => (
              <div key={s.title} className="service"><h3 className="display">{s.title}</h3><p>{s.text}</p><Link to={s.to} className="text-link">{s.label}</Link></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section navy">
        <div className="wrap columns">
          <div className="wide">
            <h2 style={{ marginBottom: 18 }}>Sanctioned tournaments</h2>
            <div className="ruled">{upcoming.map((t) => <FixtureSummary key={t.slug} tournament={t} />)}</div>
            <div className="row more">
              <Link to="/tournaments" className="button light">View all tournaments</Link>
              <Link to="/results" className="button light">View all results</Link>
            </div>
          </div>
          {liveMatch && (
            <div className="match-card">
              <Photo photo={photos.tackle} className="cover" style={{ aspectRatio: '16 / 9' }} />
              <div className="body">
                <p><span className="tag">Live</span> <strong>{liveMatch.competition}, {liveMatch.round.toLowerCase()}</strong></p>
                <div className="teams display"><span>{clubName(liveMatch.home)}</span><b>{scoreText(liveMatch.score)}</b><span>{clubName(liveMatch.away)}</span></div>
                <Link to="/live" className="button primary">Watch live</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section wrap">
        <SectionHead title="Leadership and officials" text="The people responsible for running the federation." />
        <div className="grid">{leaders.map((p, i) => <PersonCard key={p.role} person={p} index={i} />)}</div>
        <nav aria-label="People" className="row more">
          {['organizers', 'referees', 'coaches', 'commentators', 'teams'].map((page) => <Link key={page} to={`/${page}`} className="button">View all {page}</Link>)}
        </nav>
      </section>

      <section className="section pale">
        <div className="wrap columns">
          <div className="wide">
            <h2 style={{ marginBottom: 20 }}>Notices to members</h2>
            <div className="ruled">
              {news.filter((n) => n.notice).slice(0, 4).map((n) => (
                <article key={n.slug} className="story-row notice">
                  <span>{n.topic}</span>
                  <div><h3><Link to={`/news/${n.slug}`} className="plain-link">{n.title}</Link></h3><p className="fine muted">{longDate(n.date)}</p></div>
                </article>
              ))}
            </div>
            <div className="more"><Link to="/news" className="button">View all news</Link></div>
          </div>
          <article>
            {lead.photo && <Photo photo={lead.photo} className="cover" style={{ aspectRatio: '4 / 3' }} />}
            <p className="muted" style={{ marginTop: 14 }}>{longDate(lead.date)}</p>
            <h3 style={{ fontSize: 27 }}><Link to={`/news/${lead.slug}`} className="plain-link">{lead.title}</Link></h3>
            <p>{lead.summary}</p>
          </article>
        </div>
      </section>

      <section className="section wrap">
        <SectionHead title="Sponsors and partners" text="The organizations that support the sport.">
          <Link to="/partners" className="button">View all partners</Link>
        </SectionHead>
        <div className="grid" style={{ '--min': '200px' }}>
          {partnerTiers.flatMap((t) => t.partners).slice(0, 5).map((p, i) => <PartnerLogo key={i} partner={p} />)}
        </div>
      </section>

      <CallToAction title="Bring your organization into the federation" text="Apply online. The committee reviews every new member." to="/register?type=organization" label="Start an application" />
    </>
  )
}
