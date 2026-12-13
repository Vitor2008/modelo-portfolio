import type { CSSProperties } from 'react'
import { hero } from '../site'
import { CheckIcon } from './Icons'
import './HeroPanel.css'

const kinds = ['Entrada', 'Automação', 'Resultado']

// Mostra, passo a passo, a tarefa que está sendo riscada no título sendo feita sem ninguém digitar.
export function HeroPanel({ index }: { index: number }) {
  const scene = hero.pains[index]

  return (
    <div className="panel">
      <p className="sr-only">
        Exemplos de automação: {hero.pains.map((pain) => pain.title.toLowerCase()).join('; ')}.
      </p>

      <div className="panel__head" aria-hidden="true">
        <span className="hero__dot" />
        Exemplo de automação
        <span className="panel__dots">
          {hero.pains.map((pain, position) => (
            <span key={pain.text} className={position === index ? 'is-on' : undefined} />
          ))}
        </span>
      </div>

      <div className="panel__scene" key={index} aria-hidden="true">
        <p className="panel__title">{scene.title}</p>
        <ol className="panel__steps">
          {scene.steps.map((step, position) => (
            <li key={step.text} style={{ '--d': `${0.2 + position * 0.75}s` } as CSSProperties}>
              <span className="panel__node">
                <CheckIcon size={14} />
              </span>
              <span className="panel__kind">{kinds[position]}</span>
              <b>{step.text}</b>
              <span className="panel__detail">{step.detail}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
