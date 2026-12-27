import {
  Accessibility,
  BookOpen,
  ChartLine,
  Database,
  FileText,
  Files,
  Hash,
  ImageIcon,
  KeyRound,
  LockKeyhole,
  MessagesSquare,
  MonitorSmartphone,
  Network,
  PenTool,
  Puzzle,
  RadioReceiver,
  RadioTower,
  Server,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import {
  siBabel,
  siCss,
  siDocker,
  siDotnet,
  siEslint,
  siExpo,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siReacthookform,
  siReactrouter,
  siShadcnui,
  siTailwindcss,
  siTypescript,
  siVite,
  siWebpack,
  siZod,
  type SimpleIcon,
} from 'simple-icons'
import { cn } from '@/lib/utils'

/**
 * Ícone de cada skill (mesmo nome usado em `skillGroups`).
 * Tecnologias usam o logo oficial (Simple Icons); conceitos sem logo usam um ícone de linha (Lucide).
 * Os dois herdam a cor do texto, então seguem o hover laranja e o estado selecionado do botão.
 */
const icons: Record<string, SimpleIcon | LucideIcon> = {
  HTML5: siHtml5,
  CSS3: siCss,
  JavaScript: siJavascript,
  TypeScript: siTypescript,

  'React.js': siReact,
  'React Native (Expo)': siReact,
  'Tailwind CSS': siTailwindcss,
  'React Router': siReactrouter,
  'React Hook Form': siReacthookform,
  Zod: siZod,
  'shadcn/ui': siShadcnui,
  'Expo Router': siExpo,
  'SignalR (cliente)': RadioReceiver,

  'UX/UI Design': PenTool,
  'Design responsivo': MonitorSmartphone,
  Acessibilidade: Accessibility,

  'Node.js': siNodedotjs,
  'REST APIs': Network,
  'Autenticação JWT': KeyRound,
  'ASP.NET Core': siDotnet,
  Express: siExpress,
  Prisma: siPrisma,
  argon2: Hash,
  'JSON Web Token': siJsonwebtokens,
  'SignalR (servidor)': RadioTower,

  'SQL Server': Server,
  PostgreSQL: siPostgresql,
  SQL: Database,
  'Modelagem de dados': Workflow,

  Git: siGit,
  GitHub: siGithub,
  Docker: siDocker,
  Vite: siVite,
  Webpack: siWebpack,
  Babel: siBabel,
  ESLint: siEslint,
  Figma: siFigma,

  'Cryptography (Fernet)': LockKeyhole,
  Matplotlib: ChartLine,
  PyMuPDF: FileText,
  Pillow: ImageIcon,
  PyPDF2: Files,
  'Google Generative AI': siGooglegemini,

  Comunicação: MessagesSquare,
  'Trabalho em equipe': Users,
  'Resolução de problemas': Puzzle,
  'Aprendizagem contínua': BookOpen,
}

export function SkillIcon({ skill, className }: { skill: string; className?: string }) {
  const icon = icons[skill]
  if (!icon) return null

  // Logos são preenchidos e ocupam o quadro todo; ficam um pouco menores para pesar igual aos ícones de linha.
  if ('path' in icon) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn('size-[13px] shrink-0', className)}>
        <path d={icon.path} />
      </svg>
    )
  }

  const Icon = icon
  return <Icon size={15} strokeWidth={1.6} aria-hidden="true" className={cn('shrink-0', className)} />
}
