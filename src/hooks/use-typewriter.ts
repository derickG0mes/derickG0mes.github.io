import { useEffect, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Efeito de digitação: devolve quantos caracteres de `text` já foram "digitados".
 * `delayBefore(index)` diz quantos ms esperar antes de digitar o caractere `index`
 * (defina a função fora do componente para ela não mudar a cada render).
 * Com "reduzir movimento" ativado no sistema, o texto já começa completo.
 */
export function useTypewriter(text: string, delayBefore: (index: number) => number) {
  const [typed, setTyped] = useState(() => (prefersReducedMotion() ? text.length : 0))

  useEffect(() => {
    if (typed >= text.length) return
    const timer = window.setTimeout(() => setTyped((count) => count + 1), delayBefore(typed))
    return () => window.clearTimeout(timer)
  }, [typed, text, delayBefore])

  return typed
}
