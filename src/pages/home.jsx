import Navbar from '../components/navbar'
import Hero from '../components/hero'
import Gallery from '../components/gallery'
import Contact from '../components/contact'
import Socials from '../components/contact/socials'

export default function Home() {
  return (
    <div id="home" className="home">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Gallery />
        <section id="field-notes" className="field-notes" aria-labelledby="notes-heading">
          <div className="field-notes-inner page-width">
            <div>
              <p className="eyebrow">Field notes</p>
              <h2 id="notes-heading" className="section-heading">From <em>the field.</em></h2>
            </div>
            <article className="field-entry">
              <h3>A ridge in changing light</h3>
              <p>In clear daylight, the snow and the forest give each slope a distinct edge. When clouds fill the valley, the ridges look softer and seem to overlap. By the last frame, the moon and a few lights below it are all that stand out.</p>
              <a className="text-link" href="#gallery">See the photo story <span aria-hidden="true">↗</span></a>
            </article>
          </div>
        </section>
        <section id="about" className="about-section page-width" aria-labelledby="about-heading">
          <img src={import.meta.env.BASE_URL + 'portrait.webp'} alt="Deepanjal Shukla" width="640" height="783" loading="lazy" />
          <div>
            <p className="eyebrow">About</p>
            <h2 id="about-heading" className="section-heading">Hi, I’m <em>Deepanjal.</em></h2>
            <p>I’m a nature and landscape photographer from India and a web developer. This is where I share the places I photograph and the things I notice along the way.</p>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="site-footer-inner page-width">
          <a className="footer-name" href="#home">Deepanjal Shukla</a>
          <Socials />
          <a className="footer-top" href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </div>
  )
}
