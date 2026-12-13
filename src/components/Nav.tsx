import { useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { defaultWhatsappText, nav, site, whatsappLink } from '../site'
import { Mark, WhatsAppIcon } from './Icons'
import './Nav.css'

export function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setSolid(latest > 24)
    setHidden(latest > previous && latest > 320)
  })

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const classes = ['nav', solid && 'nav--solid', hidden && !open && 'nav--hidden', open && 'nav--open']
    .filter(Boolean)
    .join(' ')

  return (
    <header className={classes}>
      <div className="nav__bar wrap">
        <a className="nav__brand" href="#topo" onClick={() => setOpen(false)}>
          <Mark size={32} />
          <span>{site.name}</span>
        </a>

        <nav className="nav__links" aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--small nav__cta" href={whatsappLink(defaultWhatsappText)} target="_blank" rel="noopener">
          <WhatsAppIcon size={18} />
          Falar no WhatsApp
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="menu" className="nav__menu" inert={!open}>
        <nav aria-label="Menu">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn" href={whatsappLink(defaultWhatsappText)} target="_blank" rel="noopener">
          <WhatsAppIcon />
          Falar no WhatsApp
        </a>
      </div>
    </header>
  )
}
