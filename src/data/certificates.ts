export type Certificate = {
  id: string
  title: string
  issuer: string
  date: string
  href: string
}

export const certificates: Certificate[] = [
  {
    id: 'user-experience',
    title: 'user experience',
    issuer: 'fiap',
    date: '2026',
    href: 'https://on.fiap.com.br/local/nanocourses/gerar_certificado.php?chave=d1e0af07599ea5ac20a5f1202518ffa1&action=view',
  },
  {
    id: 'discover-devlinks',
    title: 'discover — devlinks',
    issuer: 'rocketseat',
    date: '2025',
    href: 'https://app.rocketseat.com.br/certificates/9df954c6-6915-4a55-ae7b-d3da2f12e260',
  },
  {
    id: 'nlw-pocket',
    title: 'nlw pocket | iniciantes — fullstack',
    issuer: 'rocketseat',
    date: '2025',
    href: 'https://app.rocketseat.com.br/certificates/415d991c-581d-4c2f-a8dc-c936313f56e8',
  },
  {
    id: 'html-css-alura',
    title: 'html e css: praticando html/css',
    issuer: 'alura',
    date: '2025',
    href: 'https://cursos.alura.com.br/certificate/4aa854e7-a606-4619-b800-66b69fdbe59f',
  },
]
