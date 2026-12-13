import { useState } from 'react'
import type { FormEvent } from 'react'
import { contact, site, whatsappLink } from '../site'
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from './Icons'
import { Magnetic } from './Magnetic'
import './Contact.css'

export function Contact() {
  const [need, setNeed] = useState('')
  const [error, setError] = useState('')

  // Não há servidor: o formulário monta a mensagem e abre o WhatsApp com ela pronta.
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const company = String(data.get('company') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    if (!name) {
      setError('Escreva seu nome para eu saber com quem estou falando.')
      event.currentTarget.querySelector<HTMLInputElement>('#contact-name')?.focus()
      return
    }

    setError('')
    const lines = [
      `Olá, Vitor. Aqui é ${name}${company ? `, da ${company}` : ''}.`,
      need && `Preciso de ajuda com: ${need}.`,
      message,
    ].filter(Boolean)

    window.open(whatsappLink(lines.join('\n\n')), '_blank', 'noopener')
  }

  return (
    <section className="contact on-dark" id="contato" aria-labelledby="contact-title">
      <div className="contact__grid wrap">
        <div className="contact__intro">
          <h2 id="contact-title">{contact.title}</h2>
          <p className="lead">{contact.lead}</p>

          <ul className="contact__links">
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener">
                <WhatsAppIcon />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <MailIcon />
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener me">
                <LinkedInIcon />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener me">
                <GitHubIcon />
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <form className="contact__form" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="contact-name">Seu nome</label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? 'contact-error' : undefined}
            />
            {error && (
              <p className="field__error" id="contact-error" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="contact-company">Empresa</label>
            <input id="contact-company" name="company" autoComplete="organization" />
          </div>

          <fieldset className="field">
            <legend>Com o que você precisa de ajuda?</legend>
            <div className="chips">
              {contact.needs.map((option) => (
                <label key={option} className={need === option ? 'chip is-on' : 'chip'}>
                  <input
                    type="radio"
                    name="need"
                    value={option}
                    checked={need === option}
                    onChange={() => setNeed(option)}
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <label htmlFor="contact-message">Conte um pouco do problema</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="Ex.: hoje lançamos as notas na mão e perdemos dois dias por mês conferindo."
            />
          </div>

          <div className="contact__submit">
            <Magnetic strength={0.18}>
              <button className="btn" type="submit">
                <WhatsAppIcon />
                Enviar pelo WhatsApp
              </button>
            </Magnetic>
            <p>O WhatsApp abre com a mensagem pronta. Você confere antes de enviar.</p>
          </div>
        </form>
      </div>
    </section>
  )
}
