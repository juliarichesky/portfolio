import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'the-rock-ledger',
    title: 'the rock ledger',
    description:
      'enciclopédia digital de música, desenvolvida com react, tailwindcss e typescript.',
    summary:
      'projeto de enciclopédia digital focada em música, com navegação por artistas, álbuns e curiosidades. pensei nele como um lugar pra explorar referências e descobrir coisas novas, com uma interface limpa e responsiva.',
    highlights: [
      'catálogo de artistas e álbuns com busca e filtros',
      'layout responsivo pensado pra leitura longa e navegação rápida',
      'componentes reutilizáveis com react, typescript e tailwindcss',
    ],
    tags: ['react', 'typescript', 'tailwindcss', 'vite'],
    image: '/projects/the-rock-ledger.png',
    logo: 'https://api.iconify.design/mdi/guitar-electric.svg?color=%238fd4c5',
    liveUrl: 'https://the-rock-ledger.vercel.app/',
    github: 'https://github.com/juliarichesky/the-rock-ledger',
    featured: true,
  },
  {
    id: 'cherry-diner',
    title: 'cherry diner',
    description:
      'interface temática de restaurante anos 50, desenvolvida com react, tailwindcss e typescript.',
    summary:
      'landing page com estética retrô de diner americano dos anos 50. foquei em tipografia, paleta e detalhes visuais pra criar uma experiência temática sem perder usabilidade no mobile.',
    highlights: [
      'identidade visual inspirada em diners vintage',
      'seções de cardápio, ambiente e contato com hierarquia clara',
      'design responsivo com atenção a contraste e espaçamento',
    ],
    tags: ['react', 'typescript', 'tailwindcss', 'ui'],
    image: '/projects/cherry-diner.png',
    logo: '/banners/logo-cherry-diner.png',
    liveUrl: 'https://50s-cherry-diner.vercel.app/',
    github: 'https://github.com/juliarichesky/cherry-diner',
    featured: true,
  },
  {
    id: 'terranova',
    title: 'terranova',
    description:
      'dashboard agrícola com integração de apis e banco de dados para gestão de clima, solo, água e alertas.',
    summary:
      'dashboard para acompanhar condições do campo em um só lugar: clima, solo, água e alertas. o desafio foi organizar bastante informação em uma interface que ainda fosse legível e útil no dia a dia.',
    highlights: [
      'painéis de clima, solo, irrigação e alertas em tempo real',
      'integração com apis e persistência em banco de dados',
      'visualização centralizada pra apoiar decisões no campo',
    ],
    tags: ['react', 'typescript', 'tailwindcss', 'api'],
    image: '/projects/terranova.png',
    logo: '/banners/logo-terranova-branco.png',
    liveUrl: 'https://terra-nova-delta.vercel.app/',
    github: 'https://github.com/juspanopoulos/TerraNova',
    featured: true,
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

export function getProjectById(id: string | undefined) {
  if (!id) return undefined
  return projects.find((project) => project.id === id)
}
