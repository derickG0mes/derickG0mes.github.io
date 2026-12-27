import { useId, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { CodeLink, Collapse, Container, SectionLabel } from '@/components/shared'
import { highlightClass, revealDelay } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { otherProjects, type OtherProject } from '@/data/content'

type ProjectRowProps = { project: OtherProject; index: number; highlighted: Set<string> | null }

/** Linha em destaque (mouse em cima): número, título e "Saber mais" ficam laranja. */
const rowAccent = 'transition-colors duration-300 group-hover/row:text-accent'

function ProjectRow({ project, index, highlighted }: ProjectRowProps) {
  const [open, setOpen] = useState(false)
  const detailsId = useId()

  return (
    <li
      id={project.id}
      data-reveal
      style={revealDelay(index * 70)}
      className={cn('group/row relative scroll-mt-8 border-b border-line', highlightClass(highlighted, project.id))}
    >
      <div className="grid min-h-[104px] grid-cols-[34px_minmax(0,1fr)_auto] items-center gap-x-3 py-5 md:grid-cols-[64px_minmax(0,1fr)_270px_auto] md:gap-x-0">
        <span aria-hidden="true" className={cn('text-[12px] leading-none text-muted', rowAccent)}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="transition-transform duration-300 ease-soft group-hover/row:translate-x-1.5">
          <h3 className={cn('text-[19px] leading-[26px] tracking-[-0.01em] md:text-[22px]', rowAccent)}>{project.title}</h3>
          <p className="mt-[9px] text-[12px] leading-none text-muted">{project.origin}</p>
        </div>
        <p className="hidden text-[13px] leading-none text-muted md:block">{project.stack}</p>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? 'Ocultar' : 'Saber mais sobre'} ${project.title}`}
          className={cn('group inline-flex items-center gap-4 py-2 text-[14px] leading-none font-bold hover:text-accent', rowAccent)}
        >
          Saber mais
          {/* A seta some girando e o "×" aparece no lugar */}
          <span aria-hidden="true" className="relative size-[17px]">
            <ArrowUpRight
              size={17}
              strokeWidth={1.8}
              className={cn(
                'absolute inset-0 transition duration-300 ease-soft',
                open ? 'scale-50 rotate-45 opacity-0' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
              )}
            />
            <X
              size={17}
              strokeWidth={1.8}
              className={cn('absolute inset-0 transition duration-300 ease-soft', !open && '-rotate-45 scale-50 opacity-0')}
            />
          </span>
        </button>
      </div>

      <Collapse id={detailsId} open={open}>
        <div className="pb-7 pl-[46px] md:pl-[64px]">
          <p className="max-w-[600px] text-[15px] leading-[26px] text-muted">{project.details}</p>
          <p className="mt-2 text-[13px] leading-none text-muted md:hidden">{project.stack}</p>
          <div className="mt-[18px]">
            <CodeLink href={project.href} label={project.title} />
          </div>
        </div>
      </Collapse>

      {/* Linha laranja que cresce da esquerda por cima da borda (o <li> não ganha transition para não afetar o data-reveal) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-soft group-hover/row:scale-x-100"
      />
    </li>
  )
}

export function OtherProjects({ highlighted }: { highlighted: Set<string> | null }) {
  return (
    <section aria-labelledby="titulo-outros" className="pb-24 lg:pb-[110px]">
      <Container className="pt-24 lg:pt-[107px]">
        <div data-reveal>
          <SectionLabel>02 / OUTROS PROJETOS</SectionLabel>
          <div className="mt-[34px] flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 id="titulo-outros" className="text-[36px] leading-[1.05] tracking-[-0.04em] md:text-[42px]">
              Outras explorações<span className="text-accent">.</span>
            </h2>
            <p className="text-[14px] leading-[25px] text-muted md:mb-[4px]">Cada projeto, um passo a mais.</p>
          </div>
        </div>

        <ul className="mt-11 border-t border-line">
          {otherProjects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} highlighted={highlighted} />
          ))}
        </ul>
      </Container>
    </section>
  )
}
