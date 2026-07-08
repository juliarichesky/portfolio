import type { ProseSegment } from './proseStyles'

export const projectsSection = {
  page: [
    {
      type: 'text',
      value:
        'catálogo completo dos projetos que já coloquei no ar. cada um traz contexto, stack e links para ver ao vivo ou acessar o repositório.',
    },
  ] as const satisfies readonly ProseSegment[],
} as const
