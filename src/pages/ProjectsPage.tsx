import { banners } from '@/constants'
import { projects } from '@/data'
import { Post, PostBody, ProjectCard } from '@/components/ui'

export function ProjectsPage() {
  return (
    <Post
      id="projetos-todos"
      title="todos os projetos"
      banner={banners.projetos}
      breadcrumb={[{ label: 'início', href: '/' }, { label: 'projetos' }]}
      tags={['projects', 'work', 'code']}
    >
      <PostBody>
        <p>experimentos, estudos e projetos que já saíram do papel.</p>

        <ul className="space-y-4">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard
                id={project.id}
                title={project.title}
                description={project.description}
                tags={project.tags}
                image={project.image}
                liveUrl={project.liveUrl}
                github={project.github}
              />
            </li>
          ))}
        </ul>
      </PostBody>
    </Post>
  )
}
