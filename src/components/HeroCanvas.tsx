import { useEffect, useRef } from 'react'

const GAP = 52
const TAIL = 26

type Pulse = {
  x: number
  y: number
  dx: number
  dy: number
  left: number
  speed: number
  warm: boolean
  trail: Array<[number, number]>
}

// Fundo do topo: uma malha de pontos por onde correm pulsos, como dados andando por fios.
// Os pontos perto do cursor acendem.
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !host || !ctx) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -999, y: -999 }
    let width = 0
    let height = 0
    let frame = 0
    let visible = true
    let pulses: Pulse[] = []

    const spawn = (): Pulse => {
      const horizontal = Math.random() < 0.6
      const sign = Math.random() < 0.5 ? 1 : -1
      return {
        x: Math.floor(Math.random() * (width / GAP + 1)) * GAP,
        y: Math.floor(Math.random() * (height / GAP + 1)) * GAP,
        dx: horizontal ? sign : 0,
        dy: horizontal ? 0 : sign,
        left: GAP,
        speed: 1.1 + Math.random() * 1.4,
        warm: Math.random() < 0.24,
        trail: [],
      }
    }

    const step = (pulse: Pulse) => {
      let move = pulse.speed
      while (move > 0) {
        const advance = Math.min(move, pulse.left)
        pulse.x += pulse.dx * advance
        pulse.y += pulse.dy * advance
        pulse.left -= advance
        move -= advance
        if (pulse.left <= 0) {
          pulse.left = GAP
          if (Math.random() < 0.34) {
            const sign = Math.random() < 0.5 ? 1 : -1
            const turnToVertical = pulse.dx !== 0
            pulse.dx = turnToVertical ? 0 : sign
            pulse.dy = turnToVertical ? sign : 0
          }
        }
      }
      pulse.trail.push([pulse.x, pulse.y])
      if (pulse.trail.length > TAIL) pulse.trail.shift()
      const out = pulse.x < -GAP || pulse.y < -GAP || pulse.x > width + GAP || pulse.y > height + GAP
      if (out) Object.assign(pulse, spawn())
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (let x = 0; x <= width; x += GAP) {
        for (let y = 0; y <= height; y += GAP) {
          const near = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 190)
          ctx.fillStyle = `rgba(127, 154, 255, ${0.2 + near * 0.7})`
          ctx.beginPath()
          ctx.arc(x, y, 1.15 + near * 1.6, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      ctx.lineCap = 'round'
      for (const pulse of pulses) {
        const color = pulse.warm ? '255, 176, 31' : '127, 154, 255'
        const points = pulse.trail
        for (let index = 1; index < points.length; index++) {
          ctx.strokeStyle = `rgba(${color}, ${(index / points.length) * 0.75})`
          ctx.lineWidth = 1.6
          ctx.beginPath()
          ctx.moveTo(points[index - 1][0], points[index - 1][1])
          ctx.lineTo(points[index][0], points[index][1])
          ctx.stroke()
        }
        ctx.fillStyle = `rgba(${color}, 1)`
        ctx.beginPath()
        ctx.arc(pulse.x, pulse.y, 2.4, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = () => {
      pulses.forEach(step)
      draw()
      frame = visible ? requestAnimationFrame(tick) : 0
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = host.clientWidth
      height = host.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      pulses = still ? [] : Array.from({ length: Math.min(22, Math.max(7, Math.round((width * height) / 62000))) }, spawn)
      draw()
    }

    const onMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect()
      pointer.x = event.clientX - box.left
      pointer.y = event.clientY - box.top
      if (still) draw()
    }

    const onLeave = () => {
      pointer.x = -999
      pointer.y = -999
      if (still) draw()
    }

    const sizes = new ResizeObserver(resize)
    sizes.observe(host)

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame && !still) frame = requestAnimationFrame(tick)
    })
    seen.observe(host)

    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      seen.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="hero__canvas" aria-hidden="true" />
}
