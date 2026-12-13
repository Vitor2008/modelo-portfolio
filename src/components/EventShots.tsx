import { useEffect, useRef, useState } from 'react'
import { eventShots } from '../site'
import './EventShots.css'

const source = (id: string) => `./projetos/eventos-${id}.webp`

// Capturas reais do sistema de eventos numa moldura de navegador, com abas para trocar de tela.
export function EventShots({ live }: { live: boolean }) {
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const shot = eventShots[active]

  useEffect(() => {
    if (!live || touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setActive((value) => (value + 1) % eventShots.length), 4200)
    return () => clearInterval(timer)
  }, [live, touched])

  const pick = (index: number) => {
    setTouched(true)
    setActive(index)
  }

  return (
    <figure className="shots">
      <div className="shots__window">
        <div className="shots__bar">
          <span className="shots__dots" aria-hidden="true" />
          <div className="shots__tabs" role="group" aria-label="Telas do sistema">
            {eventShots.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={index === active ? 'is-on' : undefined}
                aria-pressed={index === active}
                onClick={() => pick(index)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="shots__view"
          aria-label={`Ampliar a tela ${shot.label}`}
          onClick={() => {
            setTouched(true)
            dialog.current?.showModal()
          }}
        >
          <img key={shot.id} src={source(shot.id)} alt={shot.alt} width={1920} height={1200} loading="lazy" />
        </button>
      </div>

      <figcaption>Telas reais do sistema, com dados fictícios. Clique na imagem para ampliar.</figcaption>

      <dialog ref={dialog} className="shots__dialog" onClick={() => dialog.current?.close()}>
        <img src={source(shot.id)} alt={shot.alt} width={1920} height={1200} loading="lazy" />
        <form method="dialog">
          <button className="btn btn--small">Fechar</button>
        </form>
      </dialog>
    </figure>
  )
}
