import { CodeXml, X } from 'lucide-react'
import { Container, SectionLabel } from '@/components/shared'
import { SkillIcon } from '@/components/SkillIcon'
import { revealDelay } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { projectTitles, skillGroups, skillProjects } from '@/data/content'

type SkillsProps = {
  selected: string | null
  onSelect: (skill: string) => void
}

/** Texto ao lado do título: instrução ou resultado da seleção. */
function SelectionStatus({ selected, onClear }: { selected: string | null; onClear: () => void }) {
  if (!selected) {
    return (
      <>
        Selecione uma tecnologia para destacar
        <br className="hidden md:inline" /> os projetos em que ela foi utilizada.
      </>
    )
  }

  const ids = skillProjects[selected] ?? []

  return (
    <span className="block animate-rise [animation-duration:0.4s]">
      <span className="text-cream">{selected}</span>
      {ids.length > 0 ? (
        <>
          {' '}aparece em:{' '}
          {ids.map((id, index) => (
            <span key={id}>
              <a href={`#${id}`} className="text-cream underline decoration-accent underline-offset-4 transition-colors hover:text-accent">
                {projectTitles[id]}
              </a>
              {index < ids.length - 1 ? ', ' : '.'}
            </span>
          ))}
        </>
      ) : (
        <> não aparece nos projetos desta página.</>
      )}
      <button
        type="button"
        onClick={onClear}
        className="ml-3 inline-flex items-center gap-1 align-middle text-[12px] text-muted transition-colors hover:text-accent"
      >
        <X size={13} strokeWidth={1.8} aria-hidden="true" />
        Limpar
      </button>
    </span>
  )
}

export function Skills({ selected, onSelect }: SkillsProps) {
  return (
    <section id="skills" aria-labelledby="titulo-skills" className="scroll-mt-4 bg-surface">
      <Container className="py-24 lg:pt-[96px] lg:pb-[110px]">
        <div data-reveal>
          <div className="flex items-center justify-between">
            <SectionLabel>03 / SKILLS</SectionLabel>
            <CodeXml size={21} strokeWidth={1.6} aria-hidden="true" />
          </div>

          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 id="titulo-skills" className="text-[40px] leading-[1.05] tracking-[-0.04em] md:text-[56px]">
              Minha caixa
              <br />
              de ferramentas<span className="text-accent">.</span>
            </h2>
            <p aria-live="polite" className="text-[14px] leading-[25px] text-muted md:mb-[4px] md:max-w-[340px]">
              <SelectionStatus selected={selected} onClear={() => selected && onSelect(selected)} />
            </p>
          </div>
        </div>

        <div className="mt-[44px] grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <div key={group.title} data-reveal style={revealDelay((index % 3) * 90)}>
              <h3 className="text-[17px] leading-[20px]">{group.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-[10px]">
                {group.skills.map((skill) => {
                  const active = selected === skill
                  return (
                    <li key={skill}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => onSelect(skill)}
                        className={cn(
                          'flex h-[36px] items-center gap-[8px] border px-[12px] text-[13px] leading-none transition duration-300 ease-soft hover:-translate-y-0.5',
                          active
                            ? 'border-accent bg-accent text-white'
                            : 'border-line hover:border-accent hover:text-accent',
                        )}
                      >
                        <SkillIcon skill={skill} />
                        {skill}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
