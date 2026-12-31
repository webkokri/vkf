import { useState } from 'react'
import { Filters } from '../components/Fields'
import { Photo } from '../components/Sections'
import Video from '../components/Video'
import { gallery, videos } from '../data/photos'
import usePageTitle from '../lib/usePageTitle'

const KINDS = ['All', ...new Set(gallery.map((g) => g.kind))]

export default function Gallery() {
  usePageTitle('Gallery')
  const [kind, setKind] = useState('All')
  const [open, setOpen] = useState(gallery[0].title)
  const list = gallery.filter((g) => kind === 'All' || g.kind === kind)
  const current = list.find((g) => g.title === open) ?? list[0]
  return (
    <>
      <section className="section wrap">
        <div className="tools"><h1>Gallery</h1><Filters label="Filter photos" options={KINDS} value={kind} onChange={setKind} /></div>
        <figure>
          <Photo photo={current.photo} className="cover" style={{ aspectRatio: '16 / 9' }} />
          <figcaption aria-live="polite">{current.title} <span className="muted" style={{ fontWeight: 400 }}>{current.kind}</span></figcaption>
        </figure>
        <div className="thumbs">
          {list.map((g) => (
            <button key={g.title} type="button" aria-label={g.title} aria-pressed={g === current} onClick={() => setOpen(g.title)}><Photo photo={g.photo} alt="" /></button>
          ))}
        </div>
      </section>
      <section className="section pale">
        <div className="wrap">
          <h2 className="small" style={{ marginBottom: 22 }}>Videos</h2>
          <div className="grid one-up">{videos.map((v) => <figure key={v.title}><Video {...v} /><figcaption>{v.title}</figcaption></figure>)}</div>
        </div>
      </section>
    </>
  )
}
