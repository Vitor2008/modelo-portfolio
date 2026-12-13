import { useInView, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import type { MotionValue } from 'motion/react'
import { useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { useMedia } from '../hooks'
import { moreProjects, projects } from '../site'
import { EventShots } from './EventShots'
import { MockBoard, MockPonto, MockStudy } from './Mockups'
import './Projects.css'

type Project = (typeof projects)[number]

const visuals: Record<string, (live: boolean) => ReactNode> = {
  marcai: () => <MockPonto />,
  eventos: (live) => <EventShots live={live} />,
  easydelivery: () => <MockBoard />,
  mentoria: () => <MockStudy />,
}

function ProjectCard({
  project,
  index,
  total,
  progress,
  stacked,
}: {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
  stacked: boolean
}) {
  const ref = useRef<HTMLElement>(null)
  const live = useInView(ref, { amount: 0.3 })
  // Enquanto o próximo cartão sobe, este recua um pouco, como uma pilha de papéis.
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.045])

  return (
    <div className="project__slot" style={{ '--i': index } as CSSProperties}>
      <m.article
        ref={ref}
        className={`project project--${project.id}${live ? ' is-live' : ''}`}
        style={stacked ? { scale } : undefined}
      >
        <div className="project__text">
          <p className="project__kind">{project.kind}</p>
          <h3>{project.name}</h3>
          <p className="project__summary">{project.text}</p>
          <ul>
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div className="project__visual">{visuals[project.id]?.(live)}</div>
      </m.article>
    </div>
  )
}

export function Projects() {
  const stack = useRef<HTMLDivElement>(null)
  const stacked = useMedia('(min-width: 1080px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)')
  const { scrollYProgress } = useScroll({ target: stack, offset: ['start start', 'end end'] })

  return (
    <section className="projects section" id="projetos" aria-labelledby="projects-title">
      <div className="projects__head wrap">
        <h2 id="projects-title">Produtos que desenhei e construí do zero</h2>
        <p className="lead">
          Do banco de dados à tela, com testes automatizados, deploy e backup. Não são telas de demonstração: são
          sistemas completos.
        </p>
      </div>

      <div className={stacked ? 'projects__stack wrap is-stacked' : 'projects__stack wrap'} ref={stack}>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            total={projects.length}
            progress={scrollYProgress}
            stacked={stacked}
          />
        ))}
      </div>

      <div className="projects__more wrap">
        <h3>Outros trabalhos</h3>
        <ul>
          {moreProjects.map((item) => (
            <li key={item.name}>
              <b>{item.name}</b>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
