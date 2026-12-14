import { useState } from 'react'
import './contact.css'

const email = 'deepanjalshukla720@gmail.com'
const instagramMessage = 'https://ig.me/m/deepanjal.jpg'

export default function Contact() {
  const [draftRequested, setDraftRequested] = useState(false)

  function openEmailDraft(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const subject = encodeURIComponent('Photography portfolio inquiry')
    const body = encodeURIComponent(
      `Hi Deepanjal,\n\n${form.get('project')}\n\n${form.get('name')}\n${form.get('email')}`,
    )

    setDraftRequested(true)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="contact-inner page-width">
        <div>
          <p className="eyebrow">Work with me</p>
          <h2 id="contact-heading" className="section-heading">Want a portfolio <em>like this?</em></h2>
          <p>I design and build websites for photographers. Tell me what you shoot and what you’d like your site to do.</p>
          <div className="contact-links">
            <a className="text-link" href={`mailto:${email}`}>Email me directly <span aria-hidden="true">↗</span></a>
            <a className="text-link" href={instagramMessage} target="_blank" rel="noopener noreferrer">Message me on Instagram <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={openEmailDraft} onChange={() => setDraftRequested(false)}>
          <label>
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label className="contact-message">
            What would you like to build?
            <textarea name="project" rows="4" required />
          </label>
          <div className="contact-actions">
            <button type="submit" className="contact-submit">Open email draft <span aria-hidden="true">↗</span></button>
            <p role="status">{draftRequested && 'Send the draft from your email app when you’re ready.'}</p>
          </div>
        </form>
      </div>
    </section>
  )
}
