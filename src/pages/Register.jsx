import { useSearchParams } from 'react-router-dom'
import { Field, Filters, SubmitRow } from '../components/Fields'
import { PageBanner } from '../components/Sections'
import { photos } from '../data/photos'
import { site } from '../data/site'
import useForm from '../lib/useForm'
import usePageTitle from '../lib/usePageTitle'

const TYPES = {
  Club: { name: 'Club name', note: 'Tell us about your club and squads' },
  Organization: { name: 'Organization name', note: 'Your region and the clubs you represent' },
  Player: { name: 'Full name', note: 'Your club, position and experience' },
  Official: { name: 'Full name', note: 'Your officiating experience' },
}

export default function Register() {
  usePageTitle('Register')
  // /register?type=player opens the form for a player.
  const [params, setParams] = useSearchParams()
  const type = Object.keys(TYPES).find((t) => t.toLowerCase() === params.get('type')) ?? 'Club'
  const { onSubmit, sending, status } = useForm('registration', 'Thank you. We have received your application.', { type })
  return (
    <>
      <PageBanner title="Join the federation" text="Register an organization, a club, a player or an official." photo={photos.arena} />
      <section className="section wrap columns">
        <div className="wide">
          <h2 className="small" style={{ marginBottom: 16 }}>Your application</h2>
          <p style={{ fontWeight: 600, marginBottom: 8 }}>I am registering as</p>
          <Filters label="Registration type" options={Object.keys(TYPES)} value={type} onChange={(t) => setParams({ type: t.toLowerCase() }, { replace: true, preventScrollReset: true })} />
          <form className="form" onSubmit={onSubmit} style={{ marginTop: 24 }}>
            <Field label={TYPES[type].name} name="name" required />
            <Field label="City or town" name="city" />
            <Field label="Email address" name="email" type="email" autoComplete="email" required />
            <Field label="Phone number" name="phone" type="tel" autoComplete="tel" />
            <Field label={TYPES[type].note} name="notes" multiline />
            <SubmitRow label="Send application" sending={sending} status={status} />
          </form>
        </div>
        <div>
          <h2 className="small" style={{ marginBottom: 10 }}>What happens next</h2>
          <ol className="ruled">
            <li className="list-item"><strong>We check your details</strong><br />The secretary may ask for documents.</li>
            <li className="list-item"><strong>You pay the fee</strong><br />{site.fees} for clubs, players and officials.</li>
            <li className="list-item"><strong>You are on the register</strong><br />Clubs can enter tournaments and players get a card.</li>
          </ol>
        </div>
      </section>
    </>
  )
}
