import { about, banners, skills } from '@/constants'
import { Accordion, AccordionItem, Post, PostBody, SkillTags } from '@/components/ui'

export function About() {
  return (
    <Post id="sobre" title="sobre mim" banner={banners.sobre} tags={['about', 'bio', 'stack']}>
      <PostBody>
        {about.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <Accordion>
          <AccordionItem label="stack" defaultOpen>
            <SkillTags items={skills} prominent />
          </AccordionItem>

          <AccordionItem label="fora do código">
            <ul className="space-y-1.5 pl-5">
              {about.interests.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="shrink-0 text-link select-none">&gt;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </AccordionItem>
        </Accordion>
      </PostBody>
    </Post>
  )
}
