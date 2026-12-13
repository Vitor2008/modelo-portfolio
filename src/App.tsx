import '@fontsource-variable/bricolage-grotesque/wdth.css'
import './styles/base.css'
import { LazyMotion } from 'motion/react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Diagnostic } from './components/Diagnostic'
import { Faq } from './components/Faq'
import { FloatCta } from './components/FloatCta'
import { Flow } from './components/Flow'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Process } from './components/Process'
import { Projects } from './components/Projects'
import { Services } from './components/Services'

const loadFeatures = () => import('./motion-features').then((module) => module.default)

export default function App() {
  return (
    // O motor de animação é baixado em paralelo, depois do conteúdo já estar na tela.
    <LazyMotion features={loadFeatures} strict>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Diagnostic />
        <Flow />
        <Services />
        <Projects />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatCta />
    </LazyMotion>
  )
}
