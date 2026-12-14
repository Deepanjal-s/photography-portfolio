import Images from './galleryImages'
import './gallery.css'

export default function Gallery() {
  return (
    <section id="gallery" className="gallery-section page-width" aria-labelledby="gallery-heading">
      <div className="gallery-intro">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 id="gallery-heading" className="section-heading">Mountain <em>light.</em></h2>
        </div>
        <p className="gallery-description">Six photographs of ridges and valleys, from clear daylight to moonlight.</p>
      </div>
      <Images />
      <a className="text-link gallery-inquiry" href="#contact">
        Want a portfolio like this? <span aria-hidden="true">↗</span>
      </a>
    </section>
  )
}
