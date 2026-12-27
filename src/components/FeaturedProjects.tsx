import { useId, useState, type CSSProperties } from 'react'
import { Plus } from 'lucide-react'
import { ProjectArt } from '@/components/ProjectArt'
import { CodeLink, Collapse, Container, SectionLabel } from '@/components/shared'
import { highlightClass, revealDelay } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { featuredProjects, type FeaturedProject } from '@/data/content'

/**
 * Formatos de card: "wide" (Systemic, arte ao lado do texto no desktop) e "compact" (arte em cima do texto).
 * Com os detalhes abertos, a capa fica mais alta (a proporção anima de uma para a outra).
 */
const layouts = {
  wide: {
    article: 'mt-11 grid gap-y-8 lg:grid-cols-[minmax(0,627fr)_minmax(0,501fr)] lg:items-center lg:gap-x-10',
    info: 'lg:pr-5',
    art: { closed: 'aspect-[4/3] sm:aspect-[627/360]', open: 'aspect-square sm:aspect-[627/470]' },
  },
  compact: {
    article: 'flex flex-col',
    info: 'mt-[30px]',
    art: { closed: 'aspect-[4/3] sm:aspect-[570/290]', open: 'aspect-square sm:aspect-[570/380]' },
  },
}

type ProjectInfoProps = {
  project: FeaturedProject
  open: boolean
  onToggle: () => void
  className?: string
}

function ProjectInfo({ project, open, onToggle, className }: ProjectInfoProps) {
  const detailsId = useId()

  return (
    <div className={className}>
      <p className="text-[11px] leading-none tracking-[0.1em] text-muted">{project.category}</p>

      <div className="mt-[24px] flex items-center justify-between gap-4">
        <h3 className="text-[34px] leading-[38px] tracking-[-0.02em]">{project.title}</h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? 'Ocultar' : 'Mostrar'} detalhes do projeto ${project.title}`}
          className="grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300 hover:bg-cream/10 hover:text-accent"
        >
          {/* O "+" gira 45° e vira "×" */}
          <Plus
            size={22}
            strokeWidth={1.5}
            aria-hidden="true"
            className={cn('transition-transform duration-300 ease-soft', open && 'rotate-45')}
          />
        </button>
      </div>

      <p className="mt-4 text-[15px] leading-[20px] font-bold">{project.phrase}</p>
      <p className="mt-[12px] max-w-[470px] text-[15px] leading-[26px] text-muted">{project.description}</p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="flex h-[32px] items-center border border-line px-[9px] text-[12px] leading-none transition-colors duration-300 hover:border-cream/60"
          >
            {tag}
          </li>
        ))}
      </ul>

      <Collapse id={detailsId} open={open}>
        <div className="mt-[26px] border-t border-line pt-[22px]">
          <p className="max-w-[560px] text-[15px] leading-[26px] text-muted">{project.details}</p>
          <div className="mt-[18px]">
            <CodeLink href={project.href} label={project.title} />
          </div>
        </div>
      </Collapse>
    </div>
  )
}

type ProjectCardProps = {
  project: FeaturedProject
  layout: keyof typeof layouts
  highlighted: Set<string> | null
  style?: CSSProperties
}

/** Card do projeto: o "+" abre os detalhes e a capa cresce junto. */
function ProjectCard({ project, layout, highlighted, style }: ProjectCardProps) {
  const [open, setOpen] = useState(false)
  const classes = layouts[layout]

  return (
    <article
      id={project.id}
      data-reveal
      style={style}
      className={cn('scroll-mt-8', classes.article, highlightClass(highlighted, project.id))}
    >
      <ProjectArt
        project={project}
        expanded={open}
        className={cn(
          'w-full transition-[aspect-ratio] duration-500 ease-soft',
          open ? classes.art.open : classes.art.closed,
        )}
      />
      <ProjectInfo
        project={project}
        open={open}
        onToggle={() => setOpen((value) => !value)}
        className={classes.info}
      />
    </article>
  )
}

export function FeaturedProjects({ highlighted }: { highlighted: Set<string> | null }) {
  const [systemic, ...compact] = featuredProjects

  return (
    <section id="projetos" aria-labelledby="titulo-projetos" className="scroll-mt-4">
      <Container className="pt-20 lg:pt-[104px]">
        <div data-reveal>
          <div className="flex items-center justify-between gap-6">
            <SectionLabel>01 / PROJETOS EM DESTAQUE</SectionLabel>
            <p className="hidden text-[12px] leading-none text-muted sm:block">Do conceito à experiência.</p>
          </div>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="titulo-projetos" className="text-[40px] leading-[1.05] tracking-[-0.04em] md:text-[56px]">
              Código que vira
              <br />
              <em>experiência.</em>
            </h2>
            <p className="text-[14px] leading-[25px] text-muted md:mb-[4px]">
              Projetos que conectam o que aprendo
              <br className="hidden md:inline" /> com problemas do mundo real.
            </p>
          </div>
        </div>

        <ProjectCard project={systemic} layout="wide" highlighted={highlighted} />

        <div className="mt-11 grid gap-y-16 md:grid-cols-2 md:items-start md:gap-x-7">
          {compact.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              layout="compact"
              highlighted={highlighted}
              style={revealDelay(index * 120)}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
