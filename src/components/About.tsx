import { ArrowUpRight, MapPin } from 'lucide-react'
import { Container, ExternalLink, SectionLabel } from '@/components/shared'
import { nudgeUpRight, revealDelay } from '@/lib/motion'
import { certificates, experiences } from '@/data/content'

const twoColumns = 'grid gap-y-16 lg:grid-cols-2 lg:gap-x-20'
const subTitle = 'text-[32px] leading-[1.14] tracking-[-0.04em] md:text-[40px]'
const period = 'text-[11px] leading-none tracking-[0.12em] text-muted'

export function About() {
  return (
    <>
      <section id="sobre" aria-labelledby="titulo-sobre" className="scroll-mt-4">
        <Container className={`${twoColumns} pt-24 pb-24 lg:pt-27.5 lg:pb-25.75`}>
          <div data-reveal>
            <SectionLabel>04 / SOBRE MIM</SectionLabel>
            <h2 id="titulo-sobre" className="mt-8 text-[36px] leading-[1.06] tracking-[-0.04em] md:text-[46px]">
              Curioso por natureza.
              <br />
              Desenvolvedor
              <br />
              <em>em construção.</em>
            </h2>
            <p className="mt-9.5 flex items-center gap-2.25 text-[13px] leading-none text-muted">
              <MapPin size={16} strokeWidth={1.6} aria-hidden="true" />
              São Paulo, SP
            </p>
          </div>

          <div data-reveal style={revealDelay(120)} className="lg:pt-8.25">
            <p className="text-[20px] leading-8.25">
              Sou estudante de Análise e Desenvolvimento de Sistemas na UNIP e busco minha primeira
              oportunidade como Desenvolvedor Front-end.
            </p>
            <div className="mt-4 space-y-4 text-[15px] leading-6.75 text-muted">
              <p>
                No Systemic, sistema de gestão para restaurantes feito em grupo na UNIP, desenvolvi o
                front-end web em React, TypeScript e Tailwind CSS, o aplicativo em React Native e partes
                do back-end.
              </p>
              <p>
                O sistema tem telas de cardápio, mesas, comandas, pedidos e dashboard de vendas,
                integradas a uma API REST com autenticação JWT e banco SQL Server. Funciona em celular,
                tablet e desktop e tem suporte a leitores de tela.
              </p>
              <p>
                Nos últimos dois anos, concluí os cursos JavaScript Completo, React Completo e UI Design
                para Iniciantes, da Origamid, e as formações Web Designer Front-End e AWS Cloud
                Practitioner Foundational, pelo SENAI-SP. Sigo me aprofundando em React.
              </p>
              <p>
                Também trabalhei com vendas e atendimento, o que me deu prática em comunicação e
                negociação.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <div className={`${twoColumns} border-t border-line pt-24 pb-24 lg:pt-26.75 lg:pb-27.5`}>
          <section data-reveal aria-labelledby="titulo-experiencia">
            <SectionLabel>05 / EXPERIÊNCIA</SectionLabel>
            <h2 id="titulo-experiencia" className={`mt-7.5 ${subTitle}`}>
              Antes e além
              <br />
              do código.
            </h2>
            <ol className="mt-7">
              {experiences.map((item) => (
                <li key={item.role} className="border-t border-line pt-8 pb-7">
                  <p className={period}>{item.period}</p>
                  <h3 className="mt-4.5 text-[21px] leading-6.5 tracking-[-0.01em]">{item.role}</h3>
                  <p className="mt-3.5 text-[13px] leading-4 font-bold">{item.company}</p>
                  <p className="mt-3 max-w-105 text-[15px] leading-6.5 text-muted">{item.description}</p>
                </li>
              ))}
            </ol>
          </section>

          <section data-reveal style={revealDelay(120)} aria-labelledby="titulo-formacao">
            <SectionLabel>06 / FORMAÇÃO & CERTIFICAÇÕES</SectionLabel>
            <h2 id="titulo-formacao" className={`mt-7.5 ${subTitle}`}>
              Aprendizado
              <br />
              que continua.
            </h2>
            <div className="mt-7 border-t border-line pt-8">
              <h3 className="text-[15px] leading-4.5 font-bold">Formação acadêmica</h3>

              <h4 className="mt-7.5 text-[15px] leading-4.5 font-bold">Ensino Superior</h4>
              <p className={period}>JAN 2025 — DEZ 2026 · EM ANDAMENTO</p>
              <h5 className="mt-4.5 text-[21px] leading-6.5 tracking-[-0.01em]">
                Análise e Desenvolvimento de Sistemas
              </h5>
              <p className="mt-3.5 text-[13px] leading-4 font-bold">UNIP</p>

              <h4 className="mt-7.5 text-[15px] leading-4.5 font-bold">Ensino Médio</h4>
              <p className="mt-2.5 text-[13px] leading-4 text-muted">
                E.E. Prof. Octacilio de Carvalho Lopes · 2024
              </p>

              <h3 className="mt-9.5 text-[15px] leading-4.5 font-bold">Cursos livres</h3>
              <ul className="mt-3.5" aria-label="Cursos livres">
                {certificates.map((item) => {
                  const content = (
                    <>
                      <span className="transition-transform duration-300 ease-soft group-hover:translate-x-1">
                        <span className="block text-[14px] leading-4.25 font-bold">{item.title}</span>
                        <span className="mt-2 block text-[12px] leading-3.75 text-muted">{item.meta}</span>
                      </span>
                      {item.href && (
                        <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" className={`shrink-0 ${nudgeUpRight}`} />
                      )}
                    </>
                  )

                  return (
                    <li key={item.title} className="border-t border-line">
                      {item.href ? (
                        <ExternalLink
                          href={item.href}
                          aria-label={`${item.title}, ${item.meta}. Ver certificado`}
                          className="group flex items-center justify-between gap-4 pt-4.25 pb-4 transition-colors duration-300 hover:text-accent"
                        >
                          {content}
                        </ExternalLink>
                      ) : (
                        <div className="flex items-center justify-between gap-4 pt-4.25 pb-4">{content}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </section>
        </div>
      </Container>
    </>
  )
}
