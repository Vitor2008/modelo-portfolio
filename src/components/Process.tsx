import { useScroll, useSpring, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import type { MotionStyle, MotionValue } from 'motion/react'
import { useRef } from 'react'
import { steps } from '../site'
import './Process.css'

function Step({
  step,
  index,
  progress,
}: {
  step: (typeof steps)[number]
  index: number
  progress: MotionValue<number>
}) {
  const at = index / steps.length
  const opacity = useTransform(progress, [at - 0.04, at + 0.1], [0.32, 1])
  const dot = useTransform(progress, [at - 0.04, at + 0.06], [0.4, 1])

  return (
    <m.li className="step" style={{ opacity }}>
      <m.span className="step__dot" style={{ scale: dot }} />
      <span className="step__number">{index + 1}</span>
      <h3>{step.title}</h3>
      <p>{step.text}</p>
    </m.li>
  )
}

export function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 78%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 })

  return (
    <section className="process section" id="processo" aria-labelledby="process-title">
      <div className="wrap">
        <div className="process__head">
          <h2 id="process-title">Como é trabalhar comigo</h2>
          <p className="lead">Quatro etapas, sem surpresa no meio do caminho.</p>
        </div>

        <ol className="process__steps" ref={ref}>
          <li className="process__line" aria-hidden="true">
            <m.span style={{ '--p': progress } as MotionStyle} />
          </li>
          {steps.map((step, index) => (
            <Step key={step.title} step={step} index={index} progress={progress} />
          ))}
        </ol>
      </div>
    </section>
  )
}
