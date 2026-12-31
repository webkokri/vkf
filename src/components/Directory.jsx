import { clubById, clubs } from '../data/clubs'
import { organizationById } from '../data/organizations'
import Jersey from './Jersey'

// Shows a photo or logo. Without one, it shows a labelled space instead.
export function Slot({ image, label, alt = '', ratio, tone = 0, logo = false, className = '' }) {
  const classes = ['slot', logo ? 'logo' : `tone-${tone % 3}`, image && 'has-image', className].filter(Boolean).join(' ')
  return (
    <div className={classes} style={{ aspectRatio: ratio }}>
      {image ? <img src={image} alt={alt} loading="lazy" /> : <span>{label}</span>}
    </div>
  )
}

export function ClubTile({ club, index }) {
  return (
    <article className="club-tile">
      <Slot logo image={club.logo} label="Club logo" alt={`${club.name} logo`} ratio="1" className={index % 2 ? 'circle odd' : 'circle'} />
      <h3 className="card-title">{club.name}</h3>
      <p className="card-text">{organizationById[club.organization]?.name}</p>
    </article>
  )
}

export function ClubRow({ club, index }) {
  return (
    <article className="club-row">
      <Slot logo image={club.logo} label="Logo" alt={`${club.name} logo`} className={index % 2 ? 'circle odd' : 'circle'} />
      <div>
        <h3>{club.name}</h3>
        <p className="card-text">{organizationById[club.organization]?.name}</p>
      </div>
      <span className={club.status === 'Affiliated' ? 'club-status' : 'club-status due'}>{club.status}</span>
    </article>
  )
}

export function OrganizationCard({ organization, outlined = false }) {
  const count = clubs.filter((c) => c.organization === organization.id).length
  const detail = count ? `${count} ${count === 1 ? 'club' : 'clubs'}` : organization.note
  return (
    <article className={outlined ? 'org-card outlined' : 'org-card'}>
      <Slot logo image={organization.logo} label="Organization logo" alt={`${organization.name} logo`} ratio="16 / 9" />
      <div className="body">
        <h3>{organization.name}</h3>
        <p className="card-text">{[organization.type, detail].filter(Boolean).join(', ')}</p>
      </div>
    </article>
  )
}

export function PersonCard({ person, index }) {
  return (
    <article>
      <Slot image={person.photo} label="Photo" alt={person.name} ratio="4 / 5" tone={index} />
      <h3 className="card-title">{person.name}</h3>
      <p className="card-text">{person.role}</p>
    </article>
  )
}

export function TeamCard({ team, index }) {
  return (
    <article>
      <Slot image={team.photo} label="Team photo" alt={`${team.name} squad`} ratio="16 / 10" tone={index} />
      <h3 className="card-title">{team.name}</h3>
      <p className="card-text">{team.detail}<br />Captain: {team.captain}</p>
    </article>
  )
}

export function PlayerCard({ player, index }) {
  const club = clubById[player.club]
  return (
    <article>
      <Jersey number={player.number} kit={index} label={`${club.name} jersey, number ${player.number}`} />
      <div className="jersey-line">
        <div><h3>{player.name}</h3><p className="card-text">{club.name}</p></div>
        <div className="points"><b className="display">{player.points}</b><span className="fine muted">{player.position === 'Raider' ? 'raid points' : 'stops'}</span></div>
      </div>
    </article>
  )
}

export function PartnerLogo({ partner }) {
  const slot = <Slot logo image={partner.logo} label={partner.label} alt={partner.name} ratio="16 / 9" className="bordered" />
  return partner.url ? <a href={partner.url} aria-label={partner.name}>{slot}</a> : slot
}
