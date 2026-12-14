import details from './contactDetails'

const photographyLinks = details.filter(({ name }) => ['Instagram', 'LinkedIn', 'Portfolio'].includes(name))

export default function Socials() {
  return (
    <nav className="footer-socials" aria-label="Social and portfolio links">
      {photographyLinks.map(({ id, href, name }) => (
        <a key={id} href={href} target="_blank" rel="noopener noreferrer">
          {name === 'Portfolio' ? 'Developer portfolio' : name}
        </a>
      ))}
    </nav>
  )
}
