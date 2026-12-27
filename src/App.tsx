import { useEffect, useMemo, useState } from 'react'
import { About } from '@/components/About'
import { Contact, Footer } from '@/components/Contact'
import { FeaturedProjects } from '@/components/FeaturedProjects'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { OtherProjects } from '@/components/OtherProjects'
import { Skills } from '@/components/Skills'
import { skillProjects } from '@/data/content'
import { useReveal } from '@/hooks/use-reveal'

type Theme = 'dark' | 'light'

function App() {
  const [theme, setTheme] = useState<Theme>('dark')
  const [skill, setSkill] = useState<string | null>(null)
  useReveal()

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
  }, [theme])

  /** Projetos destacados pela tecnologia selecionada nas Skills (null = nada a destacar). */
  const highlighted = useMemo(() => {
    const ids = skill ? skillProjects[skill] : undefined
    return ids?.length ? new Set(ids) : null
  }, [skill])

  return (
    <>
      <Header theme={theme} onToggleTheme={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))} />
      <main>
        <Hero />
        <FeaturedProjects highlighted={highlighted} />
        <OtherProjects highlighted={highlighted} />
        <Skills selected={skill} onSelect={(value) => setSkill((current) => (current === value ? null : value))} />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
