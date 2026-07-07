import { Navigate, useParams } from 'react-router-dom'
import { banners } from '@/constants'
import { getProjectById } from '@/data'
import { Post, PostBody, SkillTags } from '@/components/ui'

export function ProjectPage() {
  const { id } = useParams()
  const project = getProjectById(id)

  if (!project) {
    return <Navigate to="/projetos" replace />
  }

  return (
    <Post
      id={project.id}
      title={project.title}
      banner={
        project.image
          ? { src: project.image, alt: `preview ${project.title}` }
          : banners.projetos
      }
      breadcrumb={[
        { label: 'início', href: '/' },
        { label: 'projetos', href: '/projetos' },
        { label: project.title },
      ]}
      tags={project.tags}
    >
      <PostBody>
        <p>{project.summary}</p>

        <div>
          <h3 className="mb-2 text-xs font-semibold tracking-wider text-fg uppercase">
            destaques
          </h3>
          <ul className="space-y-1.5 pl-5">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="shrink-0 text-link select-none">&gt;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-2 text-xs font-semibold tracking-wider text-fg uppercase">
            stack
          </h3>
          <SkillTags items={project.tags} prominent />
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-link-alt hover:underline"
            >
              ver ao vivo →
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="text-link hover:underline"
            >
              código no github →
            </a>
          )}
        </div>
      </PostBody>
    </Post>
  )
}
