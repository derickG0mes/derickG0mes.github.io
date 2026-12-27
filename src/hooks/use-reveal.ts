import { useEffect } from 'react'

/** Mostra com um fade suave cada elemento com [data-reveal] quando ele entra na tela. */
export function useReveal() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    // Usa um atributo (e não uma classe) porque o React reescreve o className quando o elemento muda.
    const show = (item: Element) => item.setAttribute('data-visible', '')

    if (!('IntersectionObserver' in window)) {
      items.forEach(show)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target)
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])
}
