import { series } from '../gallery/galleryContent'
import './hero.css'

export default function Hero() {
  const featured = series[0]
  const cover = featured.photos[0]

  return (
    <section className="hero-section page-width" aria-labelledby="hero-heading">
      <div className="hero-intro">
        <div>
          <p className="eyebrow">Nature &amp; landscape photography</p>
          <h1 id="hero-heading">Where the light <em>takes me.</em></h1>
        </div>
        <a className="text-link hero-link" href="#gallery">
          Explore selected work <span aria-hidden="true">↓</span>
        </a>
      </div>
      <figure className="hero-figure">
        <img
          src={cover.src}
          srcSet={cover.srcSet}
          sizes="(min-width: 1440px) 1328px, 94vw"
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          fetchPriority="high"
        />
        <figcaption>
          <span>{cover.title}</span>
          <a href={`#${featured.id}`}>From {featured.title} <span aria-hidden="true">↗</span></a>
        </figcaption>
      </figure>
    </section>
  )
}
