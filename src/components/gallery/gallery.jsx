import Images from './galleryImages'
import { series } from './galleryContent'
import './gallery.css'

function countLabel(count) {
  return `${count} ${count === 1 ? 'photograph' : 'photographs'}`
}

export default function Gallery() {
  return (
    <section id="gallery" className="gallery-section page-width" aria-label="Selected work">
      {series.map((group, index) => {
        const [first, ...rest] = group.heading
        const headingId = `${group.id}-heading`

        return (
          <div key={group.id} id={group.id} className="gallery-series" aria-labelledby={headingId} role="region">
            <div className="gallery-intro">
              <div>
                <p className="eyebrow">{index === 0 ? 'Selected work' : 'Series'}</p>
                <h2 id={headingId} className="section-heading">{first} <em>{rest.join(' ')}</em></h2>
              </div>
              <p className="gallery-description">{countLabel(group.photos.length)}. {group.description}</p>
            </div>
            <Images photos={group.photos} viewerId={group.id} />
          </div>
        )
      })}
      <a className="text-link gallery-inquiry" href="#contact">
        Want a portfolio like this? <span aria-hidden="true">↗</span>
      </a>
    </section>
  )
}
