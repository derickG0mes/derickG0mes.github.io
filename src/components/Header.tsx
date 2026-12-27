import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Collapse, Container, Logo } from '@/components/shared'

const navItems = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#skills', label: 'Skills' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
]

/** Sublinhado vermelho que cresce da esquerda no hover. */
const underline =
  'relative after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-soft hover:after:scale-x-100'

type HeaderProps = {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const themeLabel = theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'
  const ThemeIcon = theme === 'dark' ? Sun : Moon

  return (
    <header className="relative z-20">
      <Container>
        <div className="flex h-[80px] items-center justify-between border-b border-line lg:h-[98px]">
          <a href="#inicio" aria-label="Derick Enzo Gomes, voltar ao início" className="group">
            <Logo />
          </a>

          <nav aria-label="Navegação principal" className="hidden md:block">
            <ul className="flex items-center gap-[36px] text-[14px] leading-none">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={underline}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-[28px]">
            <span className="hidden text-[12px] leading-none tracking-[0.08em] text-muted md:inline">
              PORTFÓLIO / 2026
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="group -m-2 p-2 transition-colors hover:text-accent"
            >
              <ThemeIcon
                key={theme}
                size={21}
                strokeWidth={1.6}
                aria-hidden="true"
                className="animate-spin-in transition-transform duration-500 ease-soft group-hover:rotate-45"
              />
            </button>
            <button
              type="button"
              className="-m-2 p-2 md:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="menu-celular"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {menuOpen ? (
                <X key="x" size={24} aria-hidden="true" className="animate-pop" />
              ) : (
                <Menu key="menu" size={24} aria-hidden="true" className="animate-pop" />
              )}
            </button>
          </div>
        </div>

        <div className="md:hidden">
          <Collapse id="menu-celular" open={menuOpen}>
            <nav aria-label="Navegação principal" className="border-b border-line">
              <ul className="flex flex-col py-2 text-[17px]">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="block py-3 transition-colors hover:text-accent" onClick={() => setMenuOpen(false)}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Collapse>
        </div>
      </Container>
    </header>
  )
}
