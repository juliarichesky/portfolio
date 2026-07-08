import { projectsSection } from '@/constants/projectsSection'
import { projects } from '@/data'
import { AboutRichText, Post, PostBody, ProjectCard } from '@/components/ui'

export function ProjectsPage() {
  return (
    <Post
      id="projetos-todos"
      title="todos os projetos"
      breadcrumb={[{ label: 'início', href: '/' }, { label: 'projetos' }]}
      tags={['projects', 'work', 'code']}
    >
      <PostBody className="about-prose">
        <p>
          <AboutRichText segments={projectsSection.page} />
        </p>

        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard
                id={project.id}
                title={project.title}
                description={project.description}
                tags={project.tags}
                image={project.image}
                logo={project.logo}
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
