import { Link } from 'react-router-dom'
import { PageBanner } from '../components/Sections'
import { photos } from '../data/photos'
import usePageTitle from '../lib/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <PageBanner title="We can’t find that page" text="It may have moved, or the address may be wrong." photo={photos.lunge}>
      <Link to="/" className="button primary">Go to the homepage</Link>
    </PageBanner>
  )
}
