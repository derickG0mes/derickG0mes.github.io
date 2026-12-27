const GITHUB = 'https://github.com/derickG0mes'

export const links = {
  github: GITHUB,
  linkedin: 'https://linkedin.com/in/derick-enzo-gomes',
  email: 'decko28012007@gmail.com',
}

export type FeaturedProject = {
  id: string
  number: string
  category: string
  title: string
  phrase: string
  description: string
  tags: string[]
  details: string
  href: string
  art: 'systemic' | 'auth' | 'radar'
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'systemic',
    number: '01',
    category: 'GESTÃO PARA RESTAURANTES · UNIP',
    title: 'Systemic',
    phrase: 'Uma operação inteira. Uma interface.',
    description:
      'Pedidos, comandas, estoque, reservas e relatórios em uma experiência web e mobile.',
    tags: ['React', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS', 'React Native'],
    details:
      'Minha parte: front-end web em React, TypeScript e Tailwind CSS, aplicativo em React Native com Expo e apoio em partes da API em ASP.NET Core. API REST com autenticação JWT e três perfis de acesso, SignalR e acessibilidade (teclado, VLibras, alto contraste).',
    href: `${GITHUB}/systemic-pim`,
    art: 'systemic',
  },
  {
    id: 'autenticacao',
    number: '02',
    category: 'FULL STACK · PROJETO PESSOAL',
    title: 'Autenticação',
    phrase: 'Segurança desde o primeiro acesso.',
    description: 'Cadastro, login, painel protegido e recuperação de senha por e-mail.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
    details:
      'Segurança: hash argon2, cookie httpOnly com JWT, limite de tentativas por IP, validação com Zod e link de redefinição de uso único.',
    href: `${GITHUB}/auth-react-node-postgres`,
    art: 'auth',
  },
  {
    id: 'radar-de-vagas',
    number: '03',
    category: 'FRONT-END · PROJETO PESSOAL',
    title: 'Radar de Vagas',
    phrase: 'Oportunidades com mais contexto.',
    description:
      'Protótipo frontend para explorar vagas de tecnologia, consultar detalhes e avaliar processos seletivos.',
    tags: ['React', 'Vite', 'React Router', 'Tailwind CSS', 'React Hook Form'],
    details:
      'Minha parte: arquitetura das páginas, rotas, componentes reutilizáveis, filtros, formulários e dados demonstrativos. Atualmente é um protótipo frontend; pesquisa, persistência e integração com API são os próximos passos.',
    href: `${GITHUB}/radar-de-vagas`,
    art: 'radar',
  },
]

export type OtherProject = {
  id: string
  title: string
  origin: string
  stack: string
  details: string
  href: string
}

export const otherProjects: OtherProject[] = [
  {
    id: 'inclusao-digital',
    title: 'Inclusão Digital',
    origin: 'UNIP · 2025 · evolução',
    stack: 'Python · JSON · Cryptography',
    details:
      'Projeto acadêmico em equipe para educação digital, com quizzes, ranking, estatísticas e materiais em PDF. Está em revisão de segurança: a chave criptográfica versionada será removida.',
    href: `${GITHUB}/PROJETO-INTEGRADO-MULTIDISCIPLINAR`,
  },
  {
    id: 'gestao-escolar',
    title: 'Sistema de Gestão Escolar',
    origin: 'UNIP · 2025 · evolução',
    stack: 'C · JSON · Python',
    details:
      'Aplicação de terminal em C com áreas para alunos, professores e administradores; marco da evolução em programação de baixo nível e organização de módulos.',
    href: `${GITHUB}/pim-segundo-semestre-2025-2`,
  },
  {
    id: 'animais-fantasticos',
    title: 'Animais Fantásticos',
    origin: 'Origamid · 2026 · evolução',
    stack: 'JavaScript · Webpack',
    details:
      'Site em JavaScript modular com abas, FAQ, galeria, modal e Fetch API; Webpack, Babel e ESLint.',
    href: `${GITHUB}/animais-fantasticos`,
  },
  {
    id: 'slide-animais',
    title: 'Slide Animais',
    origin: 'Origamid',
    stack: 'HTML · CSS · JavaScript',
    details: 'Slide responsivo com botões, miniaturas e gesto de arrastar.',
    href: `${GITHUB}/slide-animais`,
  },
  {
    id: 'les-hijas-del-psg',
    title: 'Les Hijas del PSG',
    origin: 'SENAI',
    stack: 'HTML · CSS',
    details: 'Site responsivo de quatro páginas para uma torcida feminina do PSG.',
    href: `${GITHUB}/website-torcida-organizada-psg`,
  },
  {
    id: 'area-de-cadastro',
    title: 'Área de Cadastro',
    origin: 'Web Design',
    stack: 'HTML · CSS · JavaScript',
    details: 'Formulário com validação e mensagens de erro e sucesso.',
    href: `${GITHUB}/Area-Cadastro-JS`,
  },
]

export const skillGroups: { title: string; skills: string[] }[] = [
  { title: 'Linguagens & base web', skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript'] },
  {
    title: 'Front-end & mobile',
    skills: [
      'React.js',
      'React Native (Expo)',
      'Tailwind CSS',
      'React Router',
      'React Hook Form',
      'Zod',
      'shadcn/ui',
      'Expo Router',
      'SignalR (cliente)',
    ],
  },
  { title: 'Design & experiência', skills: ['UX/UI Design', 'Design responsivo', 'Acessibilidade'] },
  {
    title: 'Back-end & APIs',
    skills: [
      'Node.js',
      'REST APIs',
      'Autenticação JWT',
      'ASP.NET Core',
      'Express',
      'Prisma',
      'argon2',
      'JSON Web Token',
      'SignalR (servidor)',
    ],
  },
  { title: 'Banco de dados', skills: ['SQL Server', 'PostgreSQL', 'SQL', 'Modelagem de dados'] },
  {
    title: 'Ferramentas',
    skills: ['Git', 'GitHub', 'Docker', 'Vite', 'Webpack', 'Babel', 'ESLint', 'Figma'],
  },
  {
    title: 'Bibliotecas Python',
    skills: ['Cryptography (Fernet)', 'Matplotlib', 'PyMuPDF', 'Pillow', 'PyPDF2', 'Google Generative AI'],
  },
  {
    title: 'Além do código',
    skills: ['Comunicação', 'Trabalho em equipe', 'Resolução de problemas', 'Aprendizagem contínua'],
  },
]

/** Nome de cada projeto pelo id (usado no destaque das Skills). */
export const projectTitles: Record<string, string> = Object.fromEntries(
  [...featuredProjects, ...otherProjects].map((project) => [project.id, project.title]),
)

const allProjects = Object.keys(projectTitles)

/**
 * Em quais projetos cada tecnologia foi usada. Baseado nas tags, textos e repositórios dos projetos.
 * Tecnologias fora desta lista não aparecem em nenhum projeto da página.
 */
export const skillProjects: Record<string, string[]> = {
  HTML5: ['slide-animais', 'les-hijas-del-psg', 'area-de-cadastro'],
  CSS3: ['slide-animais', 'les-hijas-del-psg', 'area-de-cadastro'],
  JavaScript: ['radar-de-vagas', 'animais-fantasticos', 'slide-animais', 'area-de-cadastro'],
  TypeScript: ['systemic'],
  'React.js': ['systemic', 'autenticacao', 'radar-de-vagas'],
  'React Native (Expo)': ['systemic'],
  'Tailwind CSS': ['systemic', 'autenticacao', 'radar-de-vagas'],
  'React Router': ['systemic', 'radar-de-vagas'],
  'React Hook Form': ['radar-de-vagas'],
  Zod: ['autenticacao'],
  'shadcn/ui': ['autenticacao'],
  'SignalR (cliente)': ['systemic'],
  'Design responsivo': ['systemic', 'slide-animais', 'les-hijas-del-psg'],
  Acessibilidade: ['systemic'],
  'Node.js': ['autenticacao'],
  'REST APIs': ['systemic'],
  'Autenticação JWT': ['systemic', 'autenticacao'],
  'ASP.NET Core': ['systemic'],
  Express: ['autenticacao'],
  Prisma: ['autenticacao'],
  argon2: ['autenticacao'],
  'JSON Web Token': ['systemic', 'autenticacao'],
  'SignalR (servidor)': ['systemic'],
  'SQL Server': ['systemic'],
  PostgreSQL: ['autenticacao'],
  SQL: ['systemic', 'autenticacao'],
  Git: allProjects,
  GitHub: allProjects,
  Docker: ['systemic', 'autenticacao'],
  Vite: ['systemic', 'autenticacao', 'radar-de-vagas'],
  Webpack: ['animais-fantasticos'],
  Babel: ['animais-fantasticos'],
  ESLint: ['animais-fantasticos'],
  'Cryptography (Fernet)': ['inclusao-digital'],
  Matplotlib: ['inclusao-digital'],
  PyMuPDF: ['inclusao-digital'],
  Pillow: ['inclusao-digital'],
  PyPDF2: ['inclusao-digital'],
  'Trabalho em equipe': ['systemic', 'inclusao-digital'],
}

export const experiences = [
  {
    period: 'AGO — OUT 2026',
    role: 'Corretor de Imóveis',
    company: 'Daril Imóveis',
    description: 'Atendimento, apresentação de imóveis e condução de negociações.',
  },
  {
    period: 'FEV — MAI 2026',
    role: 'Operador de Vendas',
    company: 'Ativas Contact Center · Telemarketing',
    description: 'Venda de seguros por telefone e organização das vendas em planilhas.',
  },
]

export const certificates: { title: string; meta: string; href?: string }[] = [
  { title: 'React Completo', meta: 'Origamid · 36h · 2026', href: 'https://origamid.com/certificate/13fa3fdfca' },
  { title: 'JavaScript Completo', meta: 'Origamid · 74h · 2026', href: 'https://origamid.com/certificate/9b3943a7cc' },
  { title: 'UI Design para Iniciantes', meta: 'Origamid · 34h · 2026', href: 'https://origamid.com/certificate/4d3d78e8' },
  { title: 'Web Designer Front-End', meta: 'SENAI-SP · 180h · 2025' },
  { title: 'AWS Cloud Practitioner Foundational', meta: 'SENAI-SP · 40h · 2025' },
  { title: 'Computação em Nuvem', meta: 'SENAC Penha · 2022' },
]
