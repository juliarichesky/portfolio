import { banners } from '@/constants'
import { resume } from '@/data'
import { AccordionLink, Post, PostBody } from '@/components/ui'

function SectionTitle({ children }: { children: string }) {
  return (
    <h3 className="mb-2 text-xs font-semibold tracking-wider text-fg uppercase">
      {children}
    </h3>
  )
}

export function ResumePage() {
  return (
    <Post
      id="curriculo"
      title="currículo"
      banner={banners.curriculo}
      breadcrumb={[{ label: 'início', href: '/' }, { label: 'currículo' }]}
      tags={['resume', 'cv', 'work']}
    >
      <PostBody>
        <div className="space-y-4">
          <p>
            {resume.intro.before}
            <a
              href={resume.intro.link.href}
              target="_blank"
              rel="noreferrer"
              className="text-link-alt hover:underline"
            >
              {resume.intro.link.label}
            </a>
            {resume.intro.after}
          </p>

          {resume.pdf && <AccordionLink href={resume.pdf} label="baixar pdf" />}
        </div>

        <div className="!mt-5 space-y-6">
          <div>
            <SectionTitle>experiência</SectionTitle>
            {resume.experience.map((job) => (
              <div key={job.company} className="space-y-2">
                <p className="font-medium text-fg">{job.company}</p>
                <p className="text-xs text-faint">
                  {job.role} · {job.period}
                </p>
                <ul className="space-y-1.5 pl-5">
                  {job.bullets.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="shrink-0 text-link select-none">&gt;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <SectionTitle>habilidades</SectionTitle>
            <p>{resume.skills.join(' · ')}</p>
          </div>

          <div>
            <SectionTitle>projetos</SectionTitle>
            <ul className="space-y-1.5 pl-5">
              {resume.projects.map((project) => (
                <li key={project.name} className="flex gap-2">
                  <span className="shrink-0 text-link select-none">&gt;</span>
                  <span>
                    <span className="text-fg">{project.name}</span> — {project.description}{' '}
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link-alt hover:underline"
                    >
                      link →
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionTitle>formação</SectionTitle>
            {resume.education.map((entry) => (
              <div key={entry.title} className="space-y-1">
                <p className="text-fg">{entry.title}</p>
                <p className="text-xs text-faint">
                  {entry.institution} · {entry.period}
                </p>
              </div>
            ))}
          </div>

          <div>
            <SectionTitle>idiomas</SectionTitle>
            <ul className="space-y-1.5 pl-5">
              {resume.languages.map((language) => (
                <li key={language} className="flex gap-2">
                  <span className="shrink-0 text-link select-none">&gt;</span>
                  <span>{language}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PostBody>
    </Post>
  )
}
