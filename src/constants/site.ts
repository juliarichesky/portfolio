export type PlaylistTrack = {
  title: string
  artist: string
  src: string
}

export const site = {
  name: 'julia guimarães',
  handle: 'portfólio',
  title: 'desenvolvedora front-end',
  tagline: 'react · typescript · interfaces',
  location: 'brasil',
  education: '3º semestre de ads',
  school: 'fiap',
  focus: 'desenvolvimento web',
  achievement: 'vencedora da global solution',
  avatar: '/juliaguimaraes.png',
  bio: 'alimentada por café, música alta e a promessa falsa de dormir cedo. se sumir do nada, fui abrir só uma aba e acabei em outra dimensão.',
  welcome:
    'bem-vindo(a) ao meu cantinho na web, fique à vontade por aqui, explore com calma e se quiser conversar, é só chamar. para melhor experiência, aperte play no áudio abaixo e aproveite.',
  description:
    'criei esse espaço para mostrar quem sou e o que ando construindo, longe da rigidez de um currículo tradicional e resgatando a estética dos antigos blogs que eu amava acompanhar.',
  playlist: [
    {
      title: 'astrothunder',
      artist: 'travis scott',
      src: '/audio/Astrothunder.mp3',
    },
    {
      title: 'you know how we do it',
      artist: 'ice cube',
      src: '/audio/You_Know_How_We_Do_It.mp3',
    },
    {
      title: 'no role modelz',
      artist: 'j.cole',
      src: '/audio/No_Role_Modelz.mp3',
    },
  ] as PlaylistTrack[],
  email: 'juliavaleriogs@gmail.com',
  github: 'https://github.com/juliarichesky',
  linkedin: 'https://www.linkedin.com/in/juliarichesky/',
  discord: 'xliessa',
  discordUrl: 'https://discord.com/users/1408467057250533418',
  whatsappUrl: '',
} as const
