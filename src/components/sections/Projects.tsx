import { banners } from '@/constants'
import { featuredProjects } from '@/data'
import { AccordionLink, Post, PostBody, ProjectCard } from '@/components/ui'

export function Projects() {
  return (
    <Post id="projetos" title="projetos" banner={banners.projetos} tags={['projects', 'work', 'code']}>
      <PostBody>
        <p>alguns dos meus projetos mais recentes.</p>

        <ul className="space-y-4">
          {featuredProjects.map((project) => (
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

        <AccordionLink to="/projetos" label="visualizar mais projetos" />
      </PostBody>
    </Post>
  )
}
