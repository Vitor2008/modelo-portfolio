import { useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import type { MotionValue } from 'motion/react'
import { useMemo, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { useReducedMotionSafe } from '../hooks'
import { flow } from '../site'
import './Flow.css'

type Pt = readonly [number, number]
type Wire = { messy: Pt[]; clean: Pt[] }

type Layout = {
  id: string
  w: number
  h: number
  nodeW: number
  nodeH: number
  hubR: number
  font: number
  seed: number
  // posição (em %) e rotação de cada etiqueta de "atrito"
  tags: readonly (readonly [number, number, number])[]
}

const WIDE: Layout = {
  id: 'wide',
  w: 1200,
  h: 520,
  nodeW: 204,
  nodeH: 54,
  hubR: 66,
  font: 17,
  seed: 29,
  tags: [
    [33, 13, -4],
    [61, 37, 3],
    [36, 80, 2],
    [66, 91, -3],
  ],
}

const TALL: Layout = {
  id: 'tall',
  w: 400,
  h: 500,
  nodeW: 142,
  nodeH: 44,
  hubR: 38,
  font: 13,
  seed: 5,
  tags: [
    [50, 9, -4],
    [50, 36, 3],
    [50, 64, -2],
    [50, 91, 3],
  ],
}

// Cada fio liga uma origem a um resultado.
const PAIRS: readonly (readonly [number, number])[] = [
  [0, 2],
  [0, 3],
  [1, 0],
  [2, 3],
  [2, 1],
  [3, 0],
  [4, 1],
  [4, 2],
]

// Gerador determinístico: o servidor e o navegador desenham o mesmo emaranhado.
function seeded(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function buildWires(layout: Layout): Wire[] {
  const { w, h, nodeW } = layout
  const random = seeded(layout.seed)
  const startX = nodeW
  const endX = w - nodeW
  const span = endX - startX
  const hub: Pt = [w / 2, h / 2]
  const reach = (hub[0] - startX) * 0.55

  return PAIRS.map(([source, outcome]) => {
    const start: Pt = [startX, (h * (source + 0.5)) / flow.sources.length]
    const end: Pt = [endX, (h * (outcome + 0.5)) / flow.outcomes.length]

    const clean: Pt[] = [
      start,
      [startX + reach, start[1]],
      [hub[0] - reach, hub[1]],
      hub,
      [hub[0] + reach, hub[1]],
      [endX - reach, end[1]],
      end,
    ]

    const middle: Pt = [startX + span * (0.22 + 0.56 * random()), h * (0.06 + 0.88 * random())]
    const swing: Pt = [span * (random() - 0.5) * 0.8, h * (random() - 0.5)]
    const messy: Pt[] = [
      start,
      [startX + span * (0.25 + 0.5 * random()), start[1] + h * (random() - 0.5) * 1.5],
      [middle[0] - swing[0], middle[1] - swing[1]],
      middle,
      [middle[0] + swing[0], middle[1] + swing[1]],
      [endX - span * (0.25 + 0.5 * random()), end[1] + h * (random() - 0.5) * 1.5],
      end,
    ]

    return { messy, clean }
  })
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const ease = (value: number) => (value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2)

function pathAt(wire: Wire, amount: number) {
  const p = wire.messy.map((from, index) => {
    const to = wire.clean[index]
    const x = from[0] + (to[0] - from[0]) * amount
    const y = from[1] + (to[1] - from[1]) * amount
    return `${x.toFixed(1)} ${y.toFixed(1)}`
  })
  return `M${p[0]}C${p[1]} ${p[2]} ${p[3]}C${p[4]} ${p[5]} ${p[6]}`
}

const sourceIcons: ReactNode[] = [
  <path key="i" d="M3.5 3.5h13v13h-13zM3.5 8h13M3.5 12.2h13M8.3 8v8.5" />,
  <path key="i" d="M4 15.8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7.6L4 15.8Z" />,
  <path key="i" d="M3 5h14v10.5H3zM3.6 6l6.4 5 6.4-5" />,
  <path
    key="i"
    d="M4 5.2c0-1.3 2.7-2.4 6-2.4s6 1.1 6 2.4-2.7 2.4-6 2.4-6-1.1-6-2.4ZM4 5.2v9.6c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4V5.2M4 10c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4"
  />,
  <path key="i" d="M5 2.8h10v14.6l-2.5-1.5-2.5 1.5-2.5-1.5L5 17.4V2.8ZM7.6 7h4.8M7.6 10.4h4.8" />,
]

const outcomeIcons: ReactNode[] = [
  <path key="i" d="M3 17h14M5.6 14V9.6M10 14V5M14.4 14V7.6" />,
  <path key="i" d="M5.5 2.8h6L15 6.2v11H5.5V2.8ZM11.5 2.8v3.4H15M8 10.4h4.4M8 13.4h4.4" />,
  <path key="i" d="M10 3.2a4.4 4.4 0 0 0-4.4 4.4c0 3.9-1.6 4.9-1.6 4.9h12s-1.6-1-1.6-4.9A4.4 4.4 0 0 0 10 3.2ZM8.4 15.4a1.7 1.7 0 0 0 3.2 0" />,
  <path
    key="i"
    d="M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM10 5.8v8.4M12.3 8c-.5-.6-1.4-1-2.3-1-1.3 0-2.3.7-2.3 1.6 0 2.1 4.7 1 4.7 3.1 0 .9-1 1.6-2.4 1.6-1 0-1.9-.4-2.5-1"
  />,
]

function FlowWire({ id, wire, index, t }: { id: string; wire: Wire; index: number; t: MotionValue<number> }) {
  const d = useTransform(t, (value) => pathAt(wire, ease(clamp01(value * 1.25 - index * 0.03))))
  const stroke = useTransform(t, [0, 0.55, 1], ['rgba(197,206,226,0.38)', 'rgba(127,154,255,0.7)', 'rgba(127,154,255,1)'])
  return <m.path id={id} d={d} stroke={stroke} fill="none" strokeWidth={2} strokeLinecap="round" />
}

function FlowNode({
  x,
  y,
  layout,
  label,
  icon,
  border,
}: {
  x: number
  y: number
  layout: Layout
  label: string
  icon: ReactNode
  border?: MotionValue<string>
}) {
  const { nodeW, nodeH, font } = layout
  const iconSize = nodeH * 0.4
  const inset = nodeH * 0.3
  return (
    <g transform={`translate(${x} ${y - nodeH / 2})`}>
      <m.rect className="fd__node" width={nodeW} height={nodeH} rx={nodeH * 0.28} stroke={border} />
      <g className="fd__icon" transform={`translate(${inset} ${(nodeH - iconSize) / 2}) scale(${iconSize / 20})`}>
        {icon}
      </g>
      <text className="fd__label" x={inset + iconSize + nodeH * 0.18} y={nodeH / 2} fontSize={font} dominantBaseline="central">
        {label}
      </text>
    </g>
  )
}

function Diagram({ layout, t, animated }: { layout: Layout; t: MotionValue<number>; animated: boolean }) {
  const wires = useMemo(() => buildWires(layout), [layout])
  const { w, h, hubR, font } = layout

  const tagOpacity = useTransform(t, [0, 0.32], [1, 0])
  const hubScale = useTransform(t, [0.3, 0.78], [0, 1])
  const hubOpacity = useTransform(t, [0.3, 0.5], [0, 1])
  const pulseOpacity = useTransform(t, [0.82, 1], [0, 1])
  const doneBorder = useTransform(t, [0.8, 1], ['rgba(255,255,255,0.16)', 'rgba(69,214,170,0.95)'])

  const style = { '--ratio': w / h } as CSSProperties

  return (
    <div className={`fd fd--${layout.id}`} style={style}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-labelledby={`fd-title-${layout.id}`}>
        <title id={`fd-title-${layout.id}`}>
          Planilhas, WhatsApp, e-mail, ERP e notas fiscais ligados por fios embaralhados, que se organizam ao passar
          por um núcleo de automação e IA até chegar em painel, relatório, aviso ao cliente e financeiro.
        </title>

        {wires.map((wire, index) => (
          <FlowWire key={index} id={`${layout.id}-wire-${index}`} wire={wire} index={index} t={t} />
        ))}

        {animated && (
          <m.g style={{ opacity: pulseOpacity }}>
            {wires.map((_, index) => (
              <circle key={index} r={layout.id === 'wide' ? 4.5 : 3.2} className="fd__pulse">
                <animateMotion dur={`${2.2 + (index % 3) * 0.5}s`} begin={`-${index * 0.37}s`} repeatCount="indefinite">
                  <mpath href={`#${layout.id}-wire-${index}`} />
                </animateMotion>
              </circle>
            ))}
          </m.g>
        )}

        {flow.sources.map((label, index) => (
          <FlowNode
            key={label}
            x={0}
            y={(h * (index + 0.5)) / flow.sources.length}
            layout={layout}
            label={label}
            icon={sourceIcons[index]}
          />
        ))}

        {flow.outcomes.map((label, index) => (
          <FlowNode
            key={label}
            x={w - layout.nodeW}
            y={(h * (index + 0.5)) / flow.outcomes.length}
            layout={layout}
            label={label}
            icon={outcomeIcons[index]}
            border={doneBorder}
          />
        ))}

        <m.g className="fd__hub" style={{ scale: hubScale, opacity: hubOpacity }}>
          <circle className="fd__ring" cx={w / 2} cy={h / 2} r={hubR + 9} />
          <circle className="fd__core" cx={w / 2} cy={h / 2} r={hubR} />
          <text className="fd__hub-label" x={w / 2} y={h / 2} fontSize={font * 1.02} textAnchor="middle">
            <tspan x={w / 2} dy="-0.2em">
              {flow.hub[0]}
            </tspan>
            <tspan x={w / 2} dy="1.15em">
              {flow.hub[1]}
            </tspan>
          </text>
        </m.g>
      </svg>

      <m.ul className="fd__tags" style={{ opacity: tagOpacity }} aria-hidden="true">
        {flow.friction.map((text, index) => {
          const [left, top, rotate] = layout.tags[index]
          return (
            <li key={text} style={{ left: `${left}%`, top: `${top}%`, rotate: `${rotate}deg` }}>
              {text}
            </li>
          )
        })}
      </m.ul>
    </div>
  )
}

export function Flow() {
  const reduce = useReducedMotionSafe()
  // A cena é remontada se a preferência de movimento mudar, para trocar a fonte do progresso.
  return <FlowScene key={reduce ? 'static' : 'live'} reduce={reduce} />
}

function FlowScene({ reduce }: { reduce: boolean }) {
  const pin = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: pin, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.5 })
  const scrubbed = useTransform(smooth, [0.06, 0.74], [0, 1])
  const done = useMotionValue(1)
  const t = reduce ? done : scrubbed

  const beforeOpacity = useTransform(t, [0.22, 0.42], [1, 0])
  const afterOpacity = useTransform(t, [0.5, 0.7], [0, 1])
  const afterY = useTransform(t, [0.5, 0.7], [16, 0])

  return (
    <section className="flow on-dark" aria-labelledby="flow-title">
      <div className="flow__intro wrap">
        <h2 id="flow-title">{flow.title}</h2>
      </div>

      <div className="flow__pin" ref={pin}>
        <div className="flow__sticky wrap">
          <div className="flow__captions">
            <m.p style={{ opacity: beforeOpacity }}>{flow.before}</m.p>
            <m.p style={{ opacity: afterOpacity, y: afterY }}>{flow.after}</m.p>
          </div>

          <div className="flow__stage">
            <Diagram layout={WIDE} t={t} animated={!reduce} />
            <Diagram layout={TALL} t={t} animated={!reduce} />
          </div>

          <div className="flow__meter" aria-hidden="true">
            <span>Hoje</span>
            <span className="flow__track">
              <m.span style={{ scaleX: t }} />
            </span>
            <span>Com automação</span>
          </div>
        </div>
      </div>
    </section>
  )
}
