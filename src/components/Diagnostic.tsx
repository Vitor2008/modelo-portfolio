import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { diagnostic, whatsappLink } from '../site'
import { CheckIcon, WhatsAppIcon } from './Icons'
import { Magnetic } from './Magnetic'
import './Diagnostic.css'

const WEEKS_PER_MONTH = 4.33
const HOURS_PER_MONTH = 220

// Formatação manual: o servidor e o navegador precisam gerar exatamente o mesmo texto.
const thousands = (value: number) => Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
const money = (value: number) => `R$ ${thousands(value)}`

// Faz o número exibido correr até o valor novo, em vez de trocar de uma vez.
function useTween(target: number) {
  const [shown, setShown] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.current = target
      setShown(target)
      return
    }
    const from = current.current
    const start = performance.now()
    let frame = 0
    const run = (now: number) => {
      const t = Math.min(1, (now - start) / 520)
      current.current = from + (target - from) * (1 - (1 - t) ** 3)
      setShown(current.current)
      if (t < 1) frame = requestAnimationFrame(run)
    }
    frame = requestAnimationFrame(run)
    return () => cancelAnimationFrame(frame)
  }, [target])

  return shown
}

function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  id: string
  label: string
  value: number
  min: number
  max: number
  step: number
  display: string
  onChange: (value: number) => void
}) {
  return (
    <div className="diag__field">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{display}</output>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        style={{ '--fill': `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  )
}

export function Diagnostic() {
  const [people, setPeople] = useState(4)
  const [hours, setHours] = useState(6)
  const [cost, setCost] = useState(4000)
  const [pains, setPains] = useState<string[]>([])

  const hoursMonth = people * hours * WEEKS_PER_MONTH
  const costMonth = hoursMonth * (cost / HOURS_PER_MONTH)
  const costYear = costMonth * 12

  const shownYear = useTween(costYear)
  const shownMonth = useTween(costMonth)
  const shownHours = useTween(hoursMonth)

  const toggle = (pain: string) =>
    setPains((list) => (list.includes(pain) ? list.filter((item) => item !== pain) : [...list, pain]))

  const message = [
    'Olá, Vitor. Fiz a conta no seu site.',
    `Hoje ${people} ${people === 1 ? 'pessoa gasta' : 'pessoas gastam'} cerca de ${hours} h por semana em tarefas manuais. Isso dá perto de ${thousands(hoursMonth)} horas por mês e ${money(costYear)} por ano.`,
    pains.length ? `O que mais pesa:\n${pains.map((pain) => `- ${pain}`).join('\n')}` : '',
    'Quero entender o que dá para automatizar.',
  ]
    .filter(Boolean)
    .join('\n\n')

  return (
    <section className="diag section" id="diagnostico" aria-labelledby="diag-title">
      <div className="diag__grid wrap">
        <div className="diag__form">
          <h2 id="diag-title">{diagnostic.title}</h2>
          <p className="lead">{diagnostic.lead}</p>

          <div className="diag__fields">
            <Slider
              id="diag-people"
              label="Quantas pessoas fazem tarefas repetitivas?"
              value={people}
              min={1}
              max={40}
              step={1}
              display={`${people} ${people === 1 ? 'pessoa' : 'pessoas'}`}
              onChange={setPeople}
            />
            <Slider
              id="diag-hours"
              label="Quantas horas por semana cada uma gasta nisso?"
              value={hours}
              min={1}
              max={30}
              step={1}
              display={`${hours} h por semana`}
              onChange={setHours}
            />
            <Slider
              id="diag-cost"
              label="Custo mensal médio por pessoa, com encargos"
              value={cost}
              min={1500}
              max={15000}
              step={250}
              display={money(cost)}
              onChange={setCost}
            />
          </div>

          <fieldset className="diag__pains">
            <legend>O que mais acontece aí? Marque o que reconhecer.</legend>
            {diagnostic.pains.map((pain) => (
              <label key={pain} className={pains.includes(pain) ? 'is-on' : undefined}>
                <input type="checkbox" checked={pains.includes(pain)} onChange={() => toggle(pain)} />
                <span className="diag__box">
                  <CheckIcon size={13} />
                </span>
                {pain}
              </label>
            ))}
          </fieldset>
        </div>

        <div className="diag__result on-dark">
          <p className="diag__label">Esse trabalho manual custa perto de</p>
          <p className="diag__total">
            {money(shownYear)}
            <small>por ano</small>
          </p>

          <dl className="diag__lines">
            <div>
              <dt>Horas gastas por mês</dt>
              <dd>{thousands(shownHours)} h</dd>
            </div>
            <div>
              <dt>Em dias de trabalho</dt>
              <dd>{thousands(shownHours / 8)} dias por mês</dd>
            </div>
            <div>
              <dt>Custo por mês</dt>
              <dd>{money(shownMonth)}</dd>
            </div>
          </dl>

          <Magnetic strength={0.18}>
            <a className="btn" href={whatsappLink(message)} target="_blank" rel="noopener">
              <WhatsAppIcon />
              Quero reduzir esse número
            </a>
          </Magnetic>
          <p className="diag__hint">O WhatsApp abre com a sua conta já escrita. Você confere antes de enviar.</p>
        </div>
      </div>

      <p className="diag__note wrap">{diagnostic.note}</p>
    </section>
  )
}
