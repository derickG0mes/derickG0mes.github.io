import { ArrowUpRight, Search } from 'lucide-react'
import { nudgeUpRight } from '@/lib/motion'
import { cn } from '@/lib/utils'
import type { FeaturedProject } from '@/data/content'

const themes = {
  systemic: {
    box: 'bg-accent text-white',
    number: 'text-white/85',
    note: 'text-white/90',
    circle: 'border-white/70 group-hover:bg-white group-hover:text-accent',
  },
  auth: {
    box: 'bg-olive text-paper',
    number: 'text-paper/70',
    note: 'text-paper/75',
    circle: 'border-paper/55 group-hover:bg-paper group-hover:text-olive',
  },
  radar: {
    box: 'bg-cream text-olive',
    number: 'text-olive/65',
    note: 'text-olive/65',
    circle: 'border-olive/60 group-hover:bg-olive group-hover:text-cream',
  },
} as const

/** Nome da arte + subtítulo espaçado (ex.: "auth" / "ACESSO. PROTEÇÃO. CONTROLE."). */
function Wordmark({ name, subtitle, subtitleClass }: { name: string; subtitle: string; subtitleClass?: string }) {
  return (
    <span className="flex flex-col items-start">
      <span className="text-[40px] leading-none tracking-[-0.03em]">{name}</span>
      <span className={cn('mt-3.5 text-[9.5px] leading-none font-bold tracking-[0.18em]', subtitleClass)}>
        {subtitle}
      </span>
    </span>
  )
}

function Composition({ art }: { art: FeaturedProject['art'] }) {
  if (art === 'systemic') {
    return (
      <span className="flex items-center gap-3.5">
        <span className="text-[104px] leading-none font-bold tracking-normal">S</span>
        <Wordmark name="systemic" subtitle="GESTÃO QUE CONECTA." />
      </span>
    )
  }

  if (art === 'auth') {
    return (
      <span className="flex items-center gap-7.5">
        <span className="text-[60px] leading-none tracking-[-0.04em] text-accent">{'{ }'}</span>
        <Wordmark name="auth" subtitle="ACESSO. PROTEÇÃO. CONTROLE." />
      </span>
    )
  }

  return (
    <span className="flex items-center gap-6.75">
      <Search size={56} strokeWidth={1.5} className="shrink-0" />
      <Wordmark name="radar" subtitle="ENCONTRE. COMPARE. ESCOLHA." />
    </span>
  )
}

type ProjectArtProps = {
  project: FeaturedProject
  /** Detalhes do projeto abertos: a composição cresce junto com a capa. */
  expanded?: boolean
  className?: string
}

/** Arte ilustrativa do projeto (link para o código). */
export function ProjectArt({ project, expanded = false, className }: ProjectArtProps) {
  const theme = themes[project.art]

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Ver código do projeto ${project.title} no GitHub`}
      className={cn('group relative flex items-center justify-center overflow-hidden', theme.box, className)}
    >
      {project.art === 'systemic' && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full transition-transform duration-700 ease-soft group-hover:translate-x-3"
          viewBox="0 0 627 360"
          preserveAspectRatio="xMaxYMax slice"
        >
          <circle cx="735" cy="420" r="350" fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="100" />
        </svg>
      )}

      <span aria-hidden="true" className={cn('absolute top-5.5 left-6 font-mono text-[12px] leading-none font-bold', theme.number)}>
        {project.number} /
      </span>

      {/* Com os detalhes abertos a composição também cresce (só no desktop, onde há espaço sobrando na capa) */}
      <span
        aria-hidden="true"
        className={cn(
          'relative transition-transform duration-500 ease-soft group-hover:scale-[1.04]',
          expanded && 'lg:scale-[1.15] lg:group-hover:scale-[1.19]',
        )}
      >
        <Composition art={project.art} />
      </span>

      <span
        aria-hidden="true"
        className={cn('absolute bottom-5.5 left-6 pr-20 text-[9.5px] leading-[1.3] font-bold tracking-[0.08em]', theme.note)}
      >
        COMPOSIÇÃO ILUSTRATIVA · IMAGEM A INSERIR
      </span>

      <span
        aria-hidden="true"
        className={cn(
          'absolute right-4.5 bottom-4.5 grid size-11 place-items-center rounded-full border transition-colors duration-300',
          theme.circle,
        )}
      >
        <ArrowUpRight size={18} strokeWidth={1.6} className={nudgeUpRight} />
      </span>
    </a>
  )
}
