import { nav, site } from '../site'
import { Mark } from './Icons'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="footer__grid wrap">
        <div className="footer__brand">
          <Mark size={34} />
          <p>
            <b>{site.name}</b>
            Desenvolvimento de software, automação e inteligência artificial para empresas.
          </p>
        </div>

        <nav aria-label="Rodapé">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <p className="footer__legal">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>Atendimento remoto em todo o Brasil</span>
        </p>
      </div>
    </footer>
  )
}
