import { site } from '@/constants'
import { Button, Post, PostBody } from '@/components/ui'

export function Hero() {
  const firstName = site.name.split(' ')[0].toLowerCase()

  return (
    <Post
      id="inicio"
      title={`oi, eu sou a ${firstName}`}
      pinned
      tags={['about', 'pinned', 'frontend']}
      entryMeta={{
        lines: [
          {
            label: 'onde moro',
            value: site.location,
            icon: 'location',
          },
          {
            label: 'faculdade',
            value: `${site.school} · ${site.education}`,
            icon: 'school',
          },
          {
            label: 'foco',
            value: site.focus,
            icon: 'focus',
          },
        ],
      }}
    >
      <PostBody>
        <p>
          {site.description} moro no {site.location} e esse site é meu jeito de
          mostrar quem sou, sem currículo engessado, no estilo dos tumblrs que eu
          amava ler.
        </p>

        <p>
          se quiser ver o que ando construindo, desce pro feed. se quiser
          conversar, tem um post de contato lá embaixo ♡
        </p>

        <p>
          <Button href="#projetos">ver projetos</Button>
          <span className="text-faint"> · </span>
          <Button href="#sobre">sobre mim</Button>
          <span className="text-faint"> · </span>
          <Button href="#contato">falar comigo</Button>
        </p>
      </PostBody>
    </Post>
  )
}
