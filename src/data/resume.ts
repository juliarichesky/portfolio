export const resume = {
  intro: {
    before: 'desenvolvedora full stack em estágio na ',
    link: { label: 'caputino', href: 'https://caputino.com.br/' },
    after: ', estudando análise e desenvolvimento de sistemas na fiap.',
  },
  pdf: '/curriculo.pdf',
  experience: [
    {
      company: 'caputino — soluções de produtech',
      role: 'estágio desenvolvimento full stack',
      period: '05/2026 — atual',
      bullets: [
        'desenvolvimento full stack: atuação no ciclo completo de vida de aplicações web e mobile, incluindo implementação de funcionalidades, correção de bugs e manutenção de sistemas.',
        'front-end: criação de interfaces responsivas utilizando react, typescript e tailwindcss, com foco em performance e conformidade com padrões de ui/ux.',
        'back-end e dados: desenvolvimento de regras de negócio, construção de apis e modelagem/otimização de bancos de dados.',
        'workflow: utilização de git com padrão de conventional commits e aplicação de metodologias ágeis para controle de versão e qualidade de código.',
      ],
    },
  ],
  skills: [
    'html semântico',
    'responsividade',
    'css',
    'javascript',
    'typescript',
    'react',
    'vite',
    'tailwindcss',
    'git',
    'json',
    'seo',
    'metodologias ágeis (scrum e kanban)',
    'figma',
    'canva',
    'node.js',
    'apis rest',
    'java',
  ],
  projects: [
    {
      name: 'the rock ledger',
      description:
        'enciclopédia digital de música, desenvolvida com react, tailwindcss e typescript.',
      href: 'https://the-rock-ledger.vercel.app/',
    },
    {
      name: 'cherry diner',
      description:
        'interface temática de restaurante anos 50, desenvolvida com react, tailwindcss e typescript, focada em design responsivo.',
      href: 'https://50s-cherry-diner.vercel.app/',
    },
    {
      name: 'terranova',
      description:
        'dashboard agrícola desenvolvido com react, tailwindcss e typescript, com integração de apis e banco de dados para gestão centralizada de clima, solo, água e alertas para o campo.',
      href: 'https://terra-nova-delta.vercel.app/',
    },
  ],
  education: [
    {
      title: 'tecnólogo em análise e desenvolvimento de sistemas',
      institution: 'fiap',
      period: '06/2025 — atual',
    },
  ],
  languages: ['inglês (intermediário)', 'português'],
} as const
