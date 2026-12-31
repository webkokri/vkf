import { Field, SubmitRow } from '../components/Fields'
import { PageBanner } from '../components/Sections'
import { site } from '../data/site'
import useForm from '../lib/useForm'
import usePageTitle from '../lib/usePageTitle'

const DETAILS = [['Address', site.address], ['Phone', site.phone], ['Email', site.email], ['Office hours', site.officeHours]]

export default function Contact() {
  usePageTitle('Contact')
  const { onSubmit, sending, status } = useForm('contact', 'Thank you. Your message has been sent.')
  return (
    <>
      <PageBanner title="Contact" text="Questions about tournaments, membership or the media." />
      <section className="section wrap columns">
        <div className="wide">
          <h2 className="small" style={{ marginBottom: 16 }}>Send a message</h2>
          <form className="form" onSubmit={onSubmit}>
            <Field label="Full name" name="name" autoComplete="name" required />
            <Field label="Email address" name="email" type="email" autoComplete="email" required />
            <Field label="Message" name="message" multiline required />
            <SubmitRow label="Send message" sending={sending} status={status} />
          </form>
        </div>
        <div>
          <h2 className="small" style={{ marginBottom: 10 }}>Federation office</h2>
          <dl className="ruled">{DETAILS.map(([k, v]) => <div key={k} className="list-item"><dt className="muted" style={{ fontSize: 17, fontWeight: 400 }}>{k}</dt><dd style={{ fontSize: 20, fontWeight: 700 }}>{v}</dd></div>)}</dl>
        </div>
      </section>
    </>
  )
}
