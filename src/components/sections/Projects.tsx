import { featuredProjects } from '@/data'
import { Post, PostBody, PostFooterLink, ProjectCard } from '@/components/ui'

export function Projects() {
  return (
    <Post
      id="projetos"
      title="projetos"
      tags={['projects', 'work', 'code']}
      footer={<PostFooterLink to="/projetos" label="visualizar mais projetos" />}
    >
      <PostBody className="about-prose">
        <ul className="project-list">
          {featuredProjects.map((project) => (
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
