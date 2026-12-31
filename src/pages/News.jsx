import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Filters } from '../components/Fields'
import { NoMatches, Photo } from '../components/Sections'
import { news, newsTopics } from '../data/news'
import { longDate } from '../lib/dates'
import usePageTitle from '../lib/usePageTitle'

export default function News() {
  usePageTitle('News')
  const [topic, setTopic] = useState('All')
  const [lead, ...rest] = news
  const list = (topic === 'All' ? rest : news).filter((n) => topic === 'All' || n.topic === topic)
  return (
    <div className="section wrap">
      <h1 style={{ marginBottom: 26 }}>Federation news</h1>
      <article className="columns" style={{ alignItems: 'center', gap: '24px 40px', marginBottom: 56 }}>
        {lead.photo && <Photo photo={lead.photo} className="cover wide" style={{ aspectRatio: '16 / 9' }} />}
        <div style={{ flexBasis: 340 }}>
          <p className="muted">{longDate(lead.date)}</p>
          <h2 className="small" style={{ margin: '4px 0 12px' }}>{lead.title}</h2>
          <p style={{ marginBottom: 20 }}>{lead.summary}</p>
          <Link to={`/news/${lead.slug}`} className="button primary">Read the story</Link>
        </div>
      </article>
      <div className="tools"><h2 className="small">All stories</h2><Filters label="Filter stories" options={newsTopics} value={topic} onChange={setTopic} /></div>
      <div className="grid one-up" style={{ gap: '32px 32px' }}>
        {list.map((n) => (
          <article key={n.slug} className="group">
            <p className="fine muted">{longDate(n.date)}, {n.topic}</p>
            <h3 style={{ margin: '4px 0 6px', fontSize: 23 }}><Link to={`/news/${n.slug}`} className="plain-link">{n.title}</Link></h3>
            <p>{n.summary}</p>
          </article>
        ))}
      </div>
      {!list.length && <NoMatches>No stories on this topic yet.</NoMatches>}
    </div>
  )
}
