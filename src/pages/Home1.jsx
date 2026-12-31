import { useState } from 'react'
import { Link } from 'react-router-dom'
import Bracket from '../components/Bracket'
import { ClubTile, PartnerLogo, PersonCard, PlayerCard, TeamCard } from '../components/Directory'
import { Filters } from '../components/Fields'
import { Fixture, LiveBar, Result } from '../components/Matches'
import { NoMatches, Photo, SectionHead } from '../components/Sections'
import Video from '../components/Video'
import { clubs } from '../data/clubs'
import { news } from '../data/news'
import { partnerTiers, people, teams } from '../data/people'
import { gallery, photos, videos } from '../data/photos'
import { players } from '../data/players'
import { liveMatch, results } from '../data/results'
import { tournaments } from '../data/tournaments'
import { isUpcoming, longDate } from '../lib/dates'
import usePageTitle from '../lib/usePageTitle'

const GROUNDS = ['All', 'Open ground', 'Indoor arena']
const POSITIONS = { Raiders: 'Raider', Stoppers: 'Stopper' }

function Group({ title, text, to, children }) {
  return (
    <div className="group">
      <div className="group-head">
        <h3 className="display">{title}</h3>
        <p className="muted">{text}</p>
        <Link to={to} className="text-link">View all {title.toLowerCase()}</Link>
      </div>
      {children}
    </div>
  )
}

function Officials({ page, text }) {
  const { title, groups } = people[page]
  const members = groups.flatMap((g) => g.members).slice(0, 3)
  return (
    <Group title={title} text={text} to={`/${page}`}>
      <div className="grid three">
        {members.map((person, i) => <PersonCard key={i} person={person} index={i} />)}
      </div>
    </Group>
  )
}

export default function Home1() {
  usePageTitle()
  const [ground, setGround] = useState('All')
  const [position, setPosition] = useState('Raiders')
  const upcoming = tournaments.filter((t) => isUpcoming(t) && (ground === 'All' || t.ground === ground)).slice(0, 3)
  const leaders = players.filter((p) => p.position === POSITIONS[position]).sort((a, b) => b.points - a.points).slice(0, 4)
  const [lead, ...stories] = news

  return (
    <>
      <section className="banner hero navy">
        <div className="banner-text">
          <h1>The home of competitive kabaddi</h1>
          <p className="lead">Fixtures, live scores, player records and news from every sanctioned tournament, from village grounds to indoor arenas.</p>
          <div className="row">
            {liveMatch && <Link to="/live" className="button primary large">Watch live</Link>}
            <Link to="/tournaments" className="button light large">See fixtures</Link>
          </div>
        </div>
        <div className="curve"><Photo photo={photos.dust} /></div>
      </section>
      <LiveBar />

      <section className="section wrap">
        <SectionHead title="Upcoming tournaments">
          <Filters label="Filter by venue" options={GROUNDS} value={ground} onChange={setGround} />
        </SectionHead>
        <div className="ruled">{upcoming.map((t) => <Fixture key={t.slug} tournament={t} />)}</div>
        {!upcoming.length && <NoMatches>No tournaments are scheduled here yet.</NoMatches>}
        <div className="more"><Link to="/tournaments" className="button">View all tournaments</Link></div>
      </section>

      <section className="split navy">
        <div className="photo"><Photo photo={photos.kabaddibw} /></div>
        <div className="text">
          <h2>Latest results</h2>
          {results.slice(0, 4).map((r) => <Result key={r.home + r.date + r.away} result={r} />)}
          <div className="more"><Link to="/results" className="button light">View all results</Link></div>
        </div>
      </section>

      <section className="section wrap">
        <SectionHead title="Season leaders" text="Raiders ranked by raid points, stoppers by successful stops.">
          <Filters label="Choose position" options={Object.keys(POSITIONS)} value={position} onChange={setPosition} />
        </SectionHead>
        <div className="grid">{leaders.map((p, i) => <PlayerCard key={p.id} player={p} index={i} />)}</div>
        <div className="more"><Link to="/players" className="button">View all players</Link></div>
      </section>

      <section className="section pale">
        <div className="wrap stack">
          <div>
            <h2>Clubs, teams and officials</h2>
            <p className="lead muted">Everyone who puts a tournament on the ground, from the clubs that enter to the people who run it.</p>
          </div>
          <Group title="Clubs" text="Affiliated member clubs" to="/clubs">
            <div className="grid" style={{ '--min': '170px' }}>{clubs.slice(0, 6).map((c, i) => <ClubTile key={c.id} club={c} index={i} />)}</div>
          </Group>
          <Group title="Teams" text="Federation squads" to="/teams">
            <div className="grid one-up">{teams.slice(0, 3).map((t, i) => <TeamCard key={t.name} team={t} index={i} />)}</div>
          </Group>
          <div className="columns">
            <Officials page="organizers" text="Who runs the federation" />
            <Officials page="referees" text="Match officials" />
          </div>
          <div className="columns">
            <Officials page="coaches" text="Squad staff" />
            <Officials page="commentators" text="Voices of the match" />
          </div>
          <Group title="Partners" text="Who supports the sport" to="/partners">
            <div className="grid" style={{ '--min': '200px' }}>
              {partnerTiers.flatMap((t) => t.partners).slice(0, 5).map((p, i) => <PartnerLogo key={i} partner={p} />)}
            </div>
          </Group>
        </div>
      </section>

      <Bracket />

      <section className="section wrap">
        <SectionHead title="Videos and photos" />
        <div className="columns" style={{ gap: 20 }}>
          <figure className="wide" style={{ display: 'flex', flexDirection: 'column' }}>
            <Video {...videos[0]} className="media-main" />
            <figcaption>{videos[0].title}</figcaption>
          </figure>
          <div style={{ display: 'grid', gap: 20, flex: '1 1 320px' }}>
            {[gallery[2], gallery[4]].map((item) => (
              <figure key={item.title}>
                <Photo photo={item.photo} className="cover" style={{ aspectRatio: '16 / 10' }} />
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="more"><Link to="/gallery" className="button">View all videos and photos</Link></div>
      </section>

      <section className="wrap" style={{ paddingBottom: 72 }}>
        <SectionHead title="Federation news" />
        <div className="columns">
          <article className="wide">
            {lead.photo && <Photo photo={lead.photo} className="cover" style={{ aspectRatio: '16 / 9' }} />}
            <p className="muted" style={{ marginTop: 14 }}>{longDate(lead.date)}</p>
            <h3 style={{ fontSize: 28 }}><Link to={`/news/${lead.slug}`} className="plain-link">{lead.title}</Link></h3>
            <p>{lead.summary}</p>
          </article>
          <div>
            <div className="ruled">
              {stories.slice(0, 4).map((n) => (
                <article key={n.slug} className="story-row">
                  <p className="fine muted">{longDate(n.date)}</p>
                  <h3><Link to={`/news/${n.slug}`} className="plain-link">{n.title}</Link></h3>
                </article>
              ))}
            </div>
            <div className="more"><Link to="/news" className="button">View all news</Link></div>
          </div>
        </div>
      </section>

      <section className="split red">
        <div className="text first">
          <h2>Join the federation</h2>
          <p className="lead">Affiliation puts your club, players and officials on the official register.</p>
          <div className="ruled more">
            {[
              ['Clubs', 'Affiliate, enter sanctioned tournaments and apply to host one.', 'club'],
              ['Players', 'Get a player card, a public profile and a record of your matches.', 'player'],
              ['Officials', 'Train as a referee or scorer and be assigned to fixtures.', 'official'],
            ].map(([title, text, type]) => (
              <Link key={type} to={`/register?type=${type}`} className="plain-link" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 24px', padding: '18px 0', borderBottom: '2px solid #fff' }}>
                <strong style={{ flex: '0 0 150px', fontSize: 22, lineHeight: 1.3 }}>{title}</strong>
                <span style={{ flex: '1 1 260px' }}>{text}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="photo"><Photo photo={photos.arena} /></div>
      </section>
    </>
  )
}
