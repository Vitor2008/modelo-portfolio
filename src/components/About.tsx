import { useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import type { MotionValue } from 'motion/react'
import { useRef } from 'react'
import { about } from '../site'
import './About.css'

function Word({ text, range, progress }: { text: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return <m.span style={{ opacity }}>{text} </m.span>
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 82%', 'end 48%'] })
  const words = about.statement.split(' ')

  return (
    <section className="about section" id="sobre" aria-labelledby="about-title">
      <div className="wrap">
        <h2 id="about-title" className="about__title">
          Como eu penso o seu projeto
        </h2>

        {/* As palavras acendem conforme a rolagem avança. */}
        <p className="about__statement" ref={ref}>
          {words.map((word, index) => (
            <Word
              key={index}
              text={word}
              progress={scrollYProgress}
              range={[index / words.length, Math.min(1, (index + 4) / words.length)]}
            />
          ))}
        </p>

        <div className="about__pillars">
          {about.pillars.map((pillar) => (
            <article key={pillar.title} className="about__pillar">
              <h3>{pillar.title}</h3>
              <div>
                <p>{pillar.text}</p>
                <ul>
                  {pillar.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="about__facts">
          <div>
            <h3>Formação</h3>
            <ul className="about__list">
              {about.education.map((item) => (
                <li key={item.title}>
                  <b>{item.title}</b>
                  <span>{item.where}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Certificações</h3>
            <ul className="about__list">
              {about.certifications.map((item) => (
                <li key={item}>
                  <b>{item}</b>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Ferramentas que uso</h3>
            <dl className="about__stack">
              {about.stack.map((group) => (
                <div key={group.area}>
                  <dt>{group.area}</dt>
                  <dd>{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
