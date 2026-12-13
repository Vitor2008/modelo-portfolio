import { useState } from 'react'
import { services, whatsappLink } from '../site'
import { PlusIcon } from './Icons'
import './Services.css'

export function Services() {
  const [open, setOpen] = useState(services[0].id)

  return (
    <section className="services section" id="servicos" aria-labelledby="services-title">
      <div className="services__grid wrap">
        <div className="services__intro">
          <h2 id="services-title">O que eu resolvo para a sua empresa</h2>
          <p className="lead">
            Você não precisa chegar sabendo qual tecnologia usar. Chegue com o problema. A solução pode ser uma
            automação de dois dias ou um sistema inteiro.
          </p>
        </div>

        <ul className="services__list">
          {services.map((service) => {
            const isOpen = open === service.id
            return (
              <li key={service.id} className={isOpen ? 'service is-open' : 'service'}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`service-${service.id}`}
                    onClick={() => setOpen(isOpen ? '' : service.id)}
                  >
                    <span>{service.title}</span>
                    <PlusIcon />
                  </button>
                </h3>
                <div className="service__panel" id={`service-${service.id}`} role="region" aria-label={service.title}>
                  <div className="service__inner">
                    <p>{service.text}</p>
                    <ul>
                      {service.examples.map((example) => (
                        <li key={example}>{example}</li>
                      ))}
                    </ul>
                    <a
                      className="link"
                      href={whatsappLink(`Olá, Vitor. Quero conversar sobre ${service.title.toLowerCase()}.`)}
                      target="_blank"
                      rel="noopener"
                    >
                      Conversar sobre isso
                    </a>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
