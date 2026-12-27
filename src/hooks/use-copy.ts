import { useCallback, useEffect, useRef, useState } from 'react'

export function useCopy(text: string, resetDelay = 1600) {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const timeoutRef = useRef<number | null>(null)

  const copy = useCallback(async () => {
    setError(null)

    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)

      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = window.setTimeout(() => {
        setCopied(false)
      }, resetDelay)
    } catch (copyError) {
      setCopied(false)
      setError(
        copyError instanceof Error
          ? copyError.message
          : 'Não foi possível copiar o texto.',
      )
    }
  }, [resetDelay, text])

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return { copied, copy, error }
}
