export type BannerConfig = {
  src?: string
  alt?: string
}

export const banners = {
  sobre: {
    src: '/banners/sobremim.png',
    alt: 'banner sobre mim',
  },
  projetos: {
    src: '/banners/projetos.svg',
    alt: 'banner projetos',
  },
  contato: {
    src: '/banners/contato.svg',
    alt: 'banner contato',
  },
  certificados: {
    src: '/banners/certificados.svg',
    alt: 'banner certificados',
  },
  curriculo: {
    src: '/banners/curriculo.svg',
    alt: 'banner currículo',
  },
} as const satisfies Record<string, BannerConfig>
