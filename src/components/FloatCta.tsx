import { useEffect, useState } from 'react'
import { defaultWhatsappText, whatsappLink } from '../site'
import { WhatsAppIcon } from './Icons'
import './FloatCta.css'

// Botão de WhatsApp sempre à mão: aparece depois do topo e some onde já existe outro botão igual na tela.
export function FloatCta() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const covered = new Set<Element>()

    const update = () => setShown(window.scrollY > window.innerHeight * 0.7 && covered.size === 0)

    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) covered.add(entry.target)
        else covered.delete(entry.target)
      }
      update()
    })
    document.querySelectorAll('#contato, .diag__result').forEach((element) => watcher.observe(element))

    window.addEventListener('scroll', update, { passive: true })
    update()

    return () => {
      watcher.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <a
      className={shown ? 'float-cta is-shown' : 'float-cta'}
      href={whatsappLink(defaultWhatsappText)}
      target="_blank"
      rel="noopener"
      tabIndex={shown ? undefined : -1}
      aria-hidden={shown ? undefined : true}
    >
      <WhatsAppIcon size={22} />
      <span>Falar no WhatsApp</span>
    </a>
  )
}
