import { Link, useParams } from 'react-router-dom'
import { Photo } from '../components/Sections'
import { news } from '../data/news'
import { longDate } from '../lib/dates'
import usePageTitle from '../lib/usePageTitle'
import NotFound from './NotFound'

export default function NewsArticle() {
  const { slug } = useParams()
  const story = news.find((n) => n.slug === slug)
  usePageTitle(story?.title ?? 'Page not found')
  if (!story) return <NotFound />
  return (
    <article className="section wrap">
      <div style={{ maxWidth: story.photo ? 860 : 720, margin: '0 auto 28px' }}>
        <p className="muted">{longDate(story.date)}, {story.topic}</p>
        <h1 style={{ fontSize: 'clamp(46px, 5.6vw, 72px)', marginTop: 8 }}>{story.title}</h1>
      </div>
      {story.photo && <Photo photo={story.photo} className="cover" style={{ aspectRatio: '2 / 1', marginBottom: 34 }} />}
      <div className="article">
        {(story.body ?? [story.summary]).map((text) => <p key={text}>{text}</p>)}
        <div className="row more"><Link to="/news" className="button">Back to news</Link></div>
      </div>
    </article>
  )
}
