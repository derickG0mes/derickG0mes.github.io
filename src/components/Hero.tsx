import { Fragment, useState } from 'react'
import { ArrowDown, ArrowUpRight, CodeXml, Github, Linkedin, MapPin } from 'lucide-react'
import photo from '@/assets/derick-enzo-gomes.jpg'
import { Container, ExternalLink } from '@/components/shared'
import { useTypewriter } from '@/hooks/use-typewriter'
import { nudgeUpRight } from '@/lib/motion'
import { cn } from '@/lib/utils'
import { links } from '@/data/content'

/** Partes do nome na ordem da digitação: o "." e o "Gomes" são laranja; "\n" é a quebra de linha. */
const nameParts = [
  { text: 'Derick Enzo' },
  { text: '.', className: 'text-accent' },
  { text: '\n' },
  { text: 'Gomes', className: 'text-accent' },
].map((part, index, parts) => ({
  ...part,
  start: parts.slice(0, index).reduce((total, previous) => total + previous.text.length, 0),
}))
const fullName = nameParts.map((part) => part.text).join('')

/** Ritmo da digitação (ms antes de cada caractere): espera a entrada da página e pausa no espaço e na troca de linha. */
function typingDelay(index: number) {
  if (index === 0) return 600
  const previous = fullName[index - 1]
  if (previous === '.') return 380
  if (previous === '\n') return 160
  if (previous === ' ') return 140
  return 80
}

/** Cursor da digitação. As margens somam zero, então o nome não se mexe enquanto é digitado. */
function Caret({ blinking, onEnd }: { blinking: boolean; onEnd: () => void }) {
  return (
    <span
      onAnimationEnd={onEnd}
      className={cn(
        'ml-[0.03em] -mr-[0.09em] inline-block h-[0.78em] w-[0.06em] translate-y-[0.06em] bg-accent',
        blinking && 'animate-caret',
      )}
    />
  )
}

/**
 * "Derick Enzo. Gomes" sendo digitado. O texto que falta fica invisível (mas ocupando o lugar),
 * para a página não pular. Leitores de tela leem o nome completo que está no <h1>.
 */
function TypedName() {
  const typed = useTypewriter(fullName, typingDelay)
  const done = typed === fullName.length
  const [showCaret, setShowCaret] = useState(!done)
  const caretPart = done
    ? nameParts.length - 1
    : nameParts.findIndex((part) => typed < part.start + part.text.length)

  return (
    <span aria-hidden="true">
      {nameParts.map((part, index) => {
        const caret = showCaret && index === caretPart && (
          <Caret blinking={done} onEnd={() => setShowCaret(false)} />
        )

        if (part.text === '\n') {
          return (
            <Fragment key={index}>
              {caret}
              <br />
            </Fragment>
          )
        }

        const count = Math.min(Math.max(typed - part.start, 0), part.text.length)
        return (
          <span key={index} className={part.className}>
            {part.text.slice(0, count)}
            {caret}
            <span className="invisible">{part.text.slice(count)}</span>
          </span>
        )
      })}
    </span>
  )
}

function PhotoFrame() {
  return (
    <div className="group relative mx-auto mt-20 w-[min(340px,calc(100%-40px))] animate-rise [animation-delay:320ms] lg:absolute lg:right-[40px] lg:bottom-[18px] lg:mt-0 lg:w-[340px]">
      {/* Quadro inclinado 3° (endireita um pouco no hover) */}
      <div className="relative aspect-[340/360] rotate-3 overflow-hidden border border-cream/20 bg-[#1a1a18] transition-transform duration-500 ease-soft group-hover:rotate-[1.5deg]">
        <img
          src={photo}
          alt="Derick Enzo Gomes sorrindo, de óculos e camisa preta, com os braços cruzados"
          width={960}
          height={1280}
          decoding="async"
          className="size-full object-cover object-[50%_30%]"
        />
      </div>

      {/* Etiqueta vermelha inclinada -4° sobre o canto esquerdo */}
      <div
        aria-hidden="true"
        className="absolute top-[66%] left-[-24px] -rotate-4 transition-transform duration-500 ease-soft group-hover:-translate-y-1 group-hover:-rotate-6 lg:top-[236px] lg:left-[-50px]"
      >
        <div className="absolute inset-0 translate-x-[6px] translate-y-[8px] bg-[#2a2a27]" />
        <div className="relative flex items-center gap-4 bg-accent px-5 py-[16px] text-[13px] leading-[19px] font-bold text-white">
          <CodeXml size={18} strokeWidth={2} className="shrink-0" />
          <span>
            feito de código
            <br />e curiosidade.
          </span>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="titulo-inicio">
      <Container>
        <div className="pt-8 pb-14 lg:pt-[44px] lg:pb-[57px]">
          <div className="flex h-[16px] animate-rise items-center justify-between text-[12px] leading-none tracking-[0.07em]">
            <p className="hidden items-center gap-[8px] text-muted sm:flex">
              <MapPin size={16} strokeWidth={1.6} aria-hidden="true" />
              SÃO PAULO, SP
            </p>
          </div>

          <h1
            id="titulo-inicio"
            className="mt-10 animate-rise text-[clamp(44px,14vw,140px)] leading-[0.95] font-bold tracking-[-0.04em] whitespace-nowrap [animation-delay:80ms] lg:mt-[32px]"
          >
            <span className="sr-only">Derick Enzo Gomes</span>
            <TypedName />
          </h1>

          <div className="relative mt-12 lg:mt-[58px] lg:pl-[45px]">
            <div className="relative animate-rise [animation-delay:200ms]">
              <span aria-hidden="true" className="absolute top-[18px] left-[-45px] hidden h-px w-[28px] bg-accent lg:block" />
              <p className="text-[27px] leading-[36px]">
                Desenvolvedor Front-end
                <br />
                <span className="text-muted">em formação.</span>
              </p>
              <p className="mt-[18px] max-w-[410px] text-[16px] leading-[27px] text-muted">
                Interfaces responsivas e acessíveis com React, TypeScript e Tailwind CSS, integradas a
                APIs REST.
              </p>

              <div className="mt-[26px] flex flex-wrap items-center gap-x-[28px] gap-y-4">
                <a
                  href="#projetos"
                  className="group inline-flex h-[56px] items-center gap-6 bg-accent px-[24px] text-[14px] font-bold text-white transition-colors duration-300 hover:bg-[#cf381e]"
                >
                  Ver projetos
                  <ArrowDown
                    size={18}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="transition-transform duration-300 ease-soft group-hover:translate-y-1"
                  />
                </a>
                <a
                  href="#contato"
                  className="group inline-flex h-[56px] items-center gap-[14px] text-[14px] font-bold transition-colors duration-300 hover:text-accent"
                >
                  Entrar em contato
                  <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" className={nudgeUpRight} />
                </a>
              </div>

              <ul className="mt-[28px] flex items-center gap-7 text-[13px] leading-none text-muted">
                <li>
                  <ExternalLink href={links.github} className="group flex items-center gap-[9px] transition-colors hover:text-cream">
                    <Github size={17} strokeWidth={1.6} aria-hidden="true" />
                    GitHub
                    <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" className={nudgeUpRight} />
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href={links.linkedin} className="group flex items-center gap-[9px] transition-colors hover:text-cream">
                    <Linkedin size={17} strokeWidth={1.6} aria-hidden="true" />
                    LinkedIn
                    <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" className={nudgeUpRight} />
                  </ExternalLink>
                </li>
              </ul>
            </div>

            <PhotoFrame />
          </div>
        </div>

        <div className="flex h-16 items-center justify-between border-y border-line text-[11px] leading-none tracking-[0.14em] text-muted">
          <p>IDEIAS EM INTERFACES. APRENDIZADO EM PRÁTICA.</p>
          <a href="#projetos" className="group hidden items-center gap-[16px] transition-colors hover:text-cream sm:flex">
            EXPLORE O PORTFÓLIO
            <ArrowDown
              size={15}
              strokeWidth={1.6}
              aria-hidden="true"
              className="transition-transform duration-300 ease-soft group-hover:translate-y-1"
            />
          </a>
        </div>
      </Container>
    </section>
  )
}
