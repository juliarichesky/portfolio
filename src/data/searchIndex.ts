import { about, navigation, site, skills } from '@/constants'
import { certificates, projects, resume } from '@/data'

export type SearchItem = {
  id: string
  title: string
  excerpt: string
  href: string
  category: string
  keywords: string[]
}

function stripMarkdown(text: string) {
  return text.replace(/\*\*/g, '')
}

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = []

  for (const item of navigation) {
    items.push({
      id: item.href,
      title: item.label,
      excerpt: `página · ${item.label}`,
      href: item.href,
      category: 'página',
      keywords: [item.label, item.href.replace('#', '')],
    })
  }

  items.push({
    id: 'inicio',
    title: `oi, eu sou a ${site.name.split(' ')[0]}`,
    excerpt: site.description,
    href: '/',
    category: 'post',
    keywords: [site.name, site.title, site.tagline, site.location, 'julia'],
  })

  for (const paragraph of about.intro) {
    items.push({
      id: `about-${paragraph.slice(0, 24)}`,
      title: 'sobre mim',
      excerpt: paragraph,
      href: '#sobre',
      category: 'post',
      keywords: ['sobre', 'bio', paragraph],
    })
  }

  for (const item of about.interests) {
    items.push({
      id: `interest-${item.slice(0, 24)}`,
      title: 'fora do código',
      excerpt: item,
      href: '#sobre',
      category: 'status',
      keywords: ['fora do código', 'hobbies', item],
    })
  }

  for (const skill of skills) {
    items.push({
      id: `skill-${skill}`,
      title: skill,
      excerpt: 'stack · habilidade',
      href: '#sobre',
      category: 'tag',
      keywords: [skill, 'stack', 'skill'],
    })
  }

  for (const project of projects) {
    items.push({
      id: project.id,
      title: project.title,
      excerpt: project.description,
      href: `/projetos/${project.id}`,
      category: 'projeto',
      keywords: [project.title, project.description, ...project.tags],
    })
  }

  for (const certificate of certificates) {
    items.push({
      id: certificate.id,
      title: certificate.title,
      excerpt: `${certificate.issuer} · ${certificate.date}`,
      href: '/certificados',
      category: 'certificado',
      keywords: [certificate.title, certificate.issuer, 'certificado', 'curso'],
    })
  }

  items.push({
    id: 'curriculo',
    title: 'currículo',
    excerpt: `${resume.intro.before}${resume.intro.link.label}${resume.intro.after}`,
    href: '/curriculo',
    category: 'página',
    keywords: ['currículo', 'cv', 'resume', 'trabalho'],
  })

  for (const job of resume.experience) {
    items.push({
      id: `resume-${job.company}`,
      title: 'experiência',
      excerpt: `${job.role} · ${job.company}`,
      href: '/curriculo',
      category: 'currículo',
      keywords: [job.company, job.role, 'experiência', 'estágio', 'caputino', 'currículo'],
    })

    for (const bullet of job.bullets) {
      items.push({
        id: `resume-exp-${bullet.slice(0, 16)}`,
        title: 'experiência',
        excerpt: bullet,
        href: '/curriculo',
        category: 'currículo',
        keywords: [job.company, bullet, 'experiência', 'currículo'],
      })
    }
  }

  for (const skill of resume.skills) {
    items.push({
      id: `resume-skill-${skill}`,
      title: 'habilidades',
      excerpt: skill,
      href: '/curriculo',
      category: 'currículo',
      keywords: [skill, 'habilidades', 'stack', 'currículo'],
    })
  }

  for (const project of resume.projects) {
    items.push({
      id: `resume-project-${project.name}`,
      title: 'projetos',
      excerpt: project.description,
      href: '/curriculo',
      category: 'currículo',
      keywords: [project.name, project.description, 'projetos', 'currículo'],
    })
  }

  for (const entry of resume.education) {
    items.push({
      id: `resume-edu-${entry.institution}`,
      title: 'formação',
      excerpt: `${entry.title} · ${entry.institution}`,
      href: '/curriculo',
      category: 'currículo',
      keywords: [entry.title, entry.institution, 'formação', 'fiap', 'currículo'],
    })
  }

  for (const language of resume.languages) {
    items.push({
      id: `resume-lang-${language}`,
      title: 'idiomas',
      excerpt: language,
      href: '/curriculo',
      category: 'currículo',
      keywords: [language, 'idiomas', 'currículo'],
    })
  }

  items.push({
    id: 'contato',
    title: 'contato',
    excerpt: `falar comigo · ${site.email}`,
    href: '#contato',
    category: 'post',
    keywords: ['contato', 'email', 'falar', site.email, 'github', 'linkedin', 'discord', site.discord],
  })

  if (site.github) {
    items.push({
      id: 'github',
      title: 'github',
      excerpt: site.github,
      href: site.github,
      category: 'link',
      keywords: ['github', 'código', 'repositório'],
    })
  }

  if (site.linkedin) {
    items.push({
      id: 'linkedin',
      title: 'linkedin',
      excerpt: site.linkedin,
      href: site.linkedin,
      category: 'link',
      keywords: ['linkedin', 'profissional'],
    })
  }

  if (site.discord) {
    items.push({
      id: 'discord',
      title: 'discord',
      excerpt: site.discord,
      href: '#contato',
      category: 'link',
      keywords: ['discord', site.discord],
    })
  }

  items.push({
    id: 'bio',
    title: site.name,
    excerpt: stripMarkdown(site.bio),
    href: '/',
    category: 'perfil',
    keywords: [site.name, site.handle, stripMarkdown(site.bio), site.mood],
  })

  return items
}

export const searchIndex = buildSearchIndex()
