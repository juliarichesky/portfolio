import { site } from '@/constants'
import { heroEntryMeta } from '@/constants/hero'
import { Post, PostBody } from '@/components/ui'
import { HeroMobile } from './HeroMobile'
import { HeroMusicPlayer } from './HeroMusicPlayer'

export function Hero() {
  const firstName = site.name.split(' ')[0].toLowerCase()

  return (
    <>
      <HeroMobile />

      <div className="hidden md:block">
        <Post
          id="inicio"
          title={`olá, me chamo ${firstName}`}
          pinned
          tags={['about', 'pinned', 'frontend']}
          footer={<HeroMusicPlayer />}
          welcome={site.welcome}
          entryMeta={{ lines: [...heroEntryMeta] }}
        >
          <PostBody>
            <p>{site.description}</p>
          </PostBody>
        </Post>
      </div>
    </>
  )
}
