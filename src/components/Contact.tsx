import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { Container, ExternalLink, Logo, SectionLabel } from '@/components/shared'
import { nudgeUpRight, revealDelay } from '@/lib/motion'
import { links } from '@/data/content'
import { useCopy } from '@/hooks/use-copy'

export function Contact() {
  const { copied, copy, error } = useCopy(links.email)

  return (
    <section id="contato" aria-labelledby="titulo-contato" className="scroll-mt-4 bg-paper text-ink">
      <Container className="pt-16 pb-16 lg:pt-[73px] lg:pb-[66px]">
        <div data-reveal>
          <div className="flex items-center justify-between gap-6">
            <SectionLabel className="font-normal">07 / VAMOS CONVERSAR</SectionLabel>
            <p className="flex items-center gap-[9px] text-[11px] leading-none tracking-[0.12em] sm:text-[12px]">
              <span aria-hidden="true" className="size-[6px] rounded-full bg-accent" />
              ABERTO A OPORTUNIDADES
            </p>
          </div>

          <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between lg:mt-[48px]">
            <h2 id="titulo-contato" className="text-[40px] leading-[1.045] tracking-[-0.03em] md:text-[64px]">
              Seu próximo projeto.
              <br />
              Meu próximo <em className="text-accent">passo.</em>
            </h2>
            <a
              href={`mailto:${links.email}`}
              aria-label={`Enviar e-mail para ${links.email}`}
              className="group grid size-[80px] shrink-0 place-items-center rounded-full border border-[#9a9995] transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white md:size-[104px]"
            >
              <ArrowUpRight
                size={38}
                strokeWidth={1}
                aria-hidden="true"
                className="transition-transform duration-500 ease-soft group-hover:rotate-45"
              />
            </a>
          </div>
          <p className="mt-[20px] text-[15px] leading-[22px] text-[#5f5e59]">
            Uma oportunidade, uma ideia ou uma boa conversa. Vamos conectar?
          </p>
        </div>

        <div
          data-reveal
          style={revealDelay(100)}
          className="mt-11 flex flex-col gap-6 border-t border-[#cfcec9] pt-[30px] md:flex-row md:items-center md:justify-between"
        >
          <div className="flex flex-wrap items-center gap-x-[28px] gap-y-3">
            <a
              href={`mailto:${links.email}`}
              className="text-[19px] leading-[30px] tracking-[-0.01em] break-all transition-colors duration-300 hover:text-accent sm:text-[24px]"
            >
              {links.email}
            </a>
            <button
              type="button"
              onClick={() => void copy()}
              aria-label="Copiar endereço de e-mail"
              className="inline-flex items-center gap-[8px] text-[13px] leading-none text-[#5f5e59] transition-colors duration-300 hover:text-ink"
            >
              {copied ? (
                <Check key="check" size={17} strokeWidth={1.8} aria-hidden="true" className="animate-pop text-accent" />
              ) : (
                <Copy key="copy" size={17} strokeWidth={1.6} aria-hidden="true" />
              )}
              {copied ? 'Copiado' : 'Copiar'}
            </button>
            <span className="sr-only" role="status">
              {error ? 'Não foi possível copiar o e-mail.' : copied ? 'E-mail copiado.' : ''}
            </span>
          </div>
          <ul className="flex items-center gap-8 text-[15px] leading-none">
            <li>
              <ExternalLink href={links.linkedin} className="group inline-flex items-center gap-[14px] transition-colors duration-300 hover:text-accent">
                LinkedIn
                <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" className={nudgeUpRight} />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={links.github} className="group inline-flex items-center gap-[14px] transition-colors duration-300 hover:text-accent">
                GitHub
                <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" className={nudgeUpRight} />
              </ExternalLink>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <Container className="flex flex-col gap-6 py-10 text-[12px] leading-none text-muted md:h-[110px] md:flex-row md:items-center md:justify-between md:py-0">
        <a href="#inicio" aria-label="Derick Enzo Gomes, voltar ao início" className="group text-cream">
          <Logo size="sm" />
        </a>
        <p className="tracking-[0.04em]">DERICK ENZO GOMES · 2026</p>
        <p>Todos os direitos estão reservados por Derick Enzo Gomes 2026</p>
        <a
          href="#inicio"
          className="group inline-flex items-center gap-[12px] font-bold text-cream transition-colors duration-300 hover:text-accent"
        >
          Voltar ao topo
          <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className={nudgeUpRight} />
        </a>
      </Container>
    </footer>
  )
}
