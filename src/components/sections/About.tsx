import { about, banners } from '@/constants'
import { AboutRichText, AboutStackShowcase, Post, PostBody, PostDivider, SectionTitle } from '@/components/ui'

export function About() {
  return (
    <Post id="sobre" title="sobre mim" banner={banners.sobre} tags={['about', 'bio', 'stack']}>
      <PostBody className="about-prose">
        {about.intro.map((paragraph, index) => (
          <p key={index}>
            <AboutRichText segments={paragraph} />
          </p>
        ))}

        <div className="about-experience">
          <PostDivider />

          <div>
            <SectionTitle
              icon={
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="size-3.5 shrink-0 text-fg"
                  fill="currentColor"
                >
                  <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3 1 9l11 6 9-4.91V17h2V9L12 3z" />
                </svg>
              }
            >
              {about.experience.title}
            </SectionTitle>
            <p>
              <AboutRichText segments={about.experience.subtitle} />
            </p>

            <div className="about-experience__grid">
              {about.experience.items.map((item) => (
                <div key={item.title} className="about-experience__item">
                  <p className="flex items-center gap-2 font-medium text-fg">
                    <img
                      src={item.icon}
                      alt=""
                      width={16}
                      height={16}
                      loading="lazy"
                      decoding="async"
                      className="about-experience__icon"
                    />
                    {item.title}
                  </p>
                  <p>
                    <AboutRichText segments={item.body} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <AboutStackShowcase className="!mt-6" />
      </PostBody>
    </Post>
  )
}
