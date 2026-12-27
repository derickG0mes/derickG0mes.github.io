import type { ComponentProps, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { nudgeUpRight } from '@/lib/motion'
import { cn } from '@/lib/utils'

/** Largura de referência: 1168px de conteúdo com 73px de margem em 1313px. */
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-[1314px] px-5 md:px-10 lg:px-[73px]', className)}
      {...props}
    />
  )
}

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('text-[12px] font-bold uppercase leading-none tracking-[0.07em]', className)}>
      {children}
    </p>
  )
}

export function Logo({ size = 'lg' }: { size?: 'lg' | 'sm' }) {
  return (
    <span
      className={cn(
        'inline-flex items-baseline font-bold leading-none tracking-[-0.06em]',
        size === 'lg' ? 'text-[36px]' : 'text-[30px]',
      )}
    >
      de
      <span
        aria-hidden="true"
        className={cn(
          'ml-[0.08em] inline-block bg-accent transition-transform duration-300 ease-soft group-hover:rotate-45',
          size === 'lg' ? 'size-[10px]' : 'size-[8px]',
        )}
      />
    </span>
  )
}

/** Link externo que abre em nova aba. */
export function ExternalLink({ className, ...props }: ComponentProps<'a'>) {
  return <a target="_blank" rel="noreferrer" className={className} {...props} />
}

/** Link "Ver código ↗" dos blocos que abrem no "+" e no "Saber mais". */
export function CodeLink({ href, label }: { href: string; label: string }) {
  return (
    <ExternalLink
      href={href}
      aria-label={`Ver código do projeto ${label} no GitHub`}
      className="group inline-flex items-center gap-3 text-[14px] leading-none font-bold transition-colors hover:text-accent"
    >
      Ver código
      <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" className={nudgeUpRight} />
    </ExternalLink>
  )
}

/** Bloco que abre e fecha com animação de altura. Fechado, fica inerte (fora do foco e do leitor de tela). */
export function Collapse({ id, open, children }: { id: string; open: boolean; children: ReactNode }) {
  return (
    <div
      id={id}
      inert={!open}
      className={cn(
        'grid transition-[grid-template-rows,opacity] duration-300 ease-soft',
        open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  )
}
