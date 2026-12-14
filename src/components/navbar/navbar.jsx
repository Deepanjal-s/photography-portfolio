import './navbar.css'

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="site-nav page-width" aria-label="Main navigation">
        <a className="site-name" href="#home">Deepanjal Shukla</a>
        <div className="site-nav-links">
          <a href="#gallery">Work</a>
          <a href="#field-notes">Field notes</a>
          <a href="#about">About</a>
        </div>
        <a className="site-nav-contact" href="#contact">
          Work with me <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  )
}
