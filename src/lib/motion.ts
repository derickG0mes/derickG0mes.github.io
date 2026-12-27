import type { CSSProperties } from 'react'

/** Seta que "anda" para cima e para a direita quando o link (com `group`) recebe hover. */
export const nudgeUpRight =
  'transition-transform duration-300 ease-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5'

/** Atraso da animação de entrada (para efeito em sequência). */
export const revealDelay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties

/** Projetos que não usam a tecnologia selecionada nas Skills ficam apagados. */
export function highlightClass(highlighted: Set<string> | null, id: string) {
  if (!highlighted || highlighted.has(id)) return ''
  return 'opacity-25'
}
