import { faq } from '../site'
import { PlusIcon } from './Icons'
import './Faq.css'

export function Faq() {
  return (
    <section className="faq section" aria-labelledby="faq-title">
      <div className="faq__grid wrap">
        <h2 id="faq-title">Perguntas frequentes</h2>
        <div className="faq__list">
          {faq.map((item) => (
            <details key={item.q} name="faq">
              <summary>
                <span>{item.q}</span>
                <PlusIcon />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
