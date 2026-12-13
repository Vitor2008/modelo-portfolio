import { useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { useMedia, useReducedMotionSafe } from '../hooks'
import { defaultWhatsappText, hero, site, whatsappLink } from '../site'
import { HeroCanvas } from './HeroCanvas'
import { HeroPanel } from './HeroPanel'
import { CheckIcon, WhatsAppIcon } from './Icons'
import { Magnetic } from './Magnetic'
import './Hero.css'

// Tempo de cada dor: o mesmo ciclo rege a frase riscada e a cena do painel.
const CYCLE = 3600

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotionSafe()
  const sideBySide = useMedia('(min-width: 861px)')
  const [index, setIndex] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const drift = useTransform(scrollYProgress, [0, 1], [0, -70])

  const tiltX = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 })
  const tiltY = useSpring(useMotionValue(0), { stiffness: 140, damping: 18 })

  useEffect(() => {
    if (reduce) return
    const timer = setInterval(() => setIndex((value) => (value + 1) % hero.pains.length), CYCLE)
    return () => clearInterval(timer)
  }, [reduce])

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || reduce) return
    const box = event.currentTarget.getBoundingClientRect()
    tiltY.set(((event.clientX - box.left) / box.width - 0.5) * 7)
    tiltX.set(((event.clientY - box.top) / box.height - 0.5) * -7)
  }

  const onLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <section className="hero on-dark" id="topo" ref={ref}>
      <HeroCanvas />

      <div className="hero__grid wrap">
        <div className="hero__text">
          <h1 className="hero__title">
            {hero.title.split(' ').map((word, position) => (
              <span key={position}>
                <span className="hero__word" style={{ '--i': position } as CSSProperties}>
                  <span>{word}</span>
                </span>{' '}
              </span>
            ))}
          </h1>

          {/* Uma tarefa manual aparece, é riscada e dá lugar à próxima. */}
          <p className="hero__pain">
            {hero.painLead}{' '}
            <span key={index} className="hero__pain-item">
              {hero.pains[index].text}
            </span>
          </p>

          <p className="lead hero__lead">{hero.lead}</p>

          <div className="hero__actions">
            <Magnetic>
              <a className="btn" href={whatsappLink(defaultWhatsappText)} target="_blank" rel="noopener">
                <WhatsAppIcon />
                Conversar no WhatsApp
              </a>
            </Magnetic>
            <a className="link" href="#diagnostico">
              Fazer a conta em 30 segundos
            </a>
          </div>

          <ul className="hero__facts">
            {hero.facts.map((fact) => (
              <li key={fact}>
                <CheckIcon size={16} />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <m.div className="hero__demo" style={sideBySide && !reduce ? { y: drift } : undefined}>
          <m.div
            className="hero__frame"
            style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
          >
            <HeroPanel index={index} />
          </m.div>
          {site.available && (
            <p className="hero__status">
              <span className="hero__dot" />
              Disponível para novos projetos
            </p>
          )}
        </m.div>
      </div>
    </section>
  )
}
