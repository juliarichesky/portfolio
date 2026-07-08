import type { ProseSegment } from "./proseStyles";

export const about = {
  intro: [
    [
      { type: "text", value: "minha conexão com " },
      { type: "bold", value: "desenvolvimento web" },
      {
        type: "text",
        value:
          " vem desde criança. passava horas mexendo em blogs, javascript, html e css. desde então, sempre soube que era isso que eu queria fazer.",
      },
    ],
    [
      { type: "text", value: "hoje estudo " },
      { type: "bold", value: "análise e desenvolvimento de sistemas" },
      { type: "text", value: " na fiap" },
      { type: "text", value: " e sou " },
      { type: "bold", value: "estagiária " },
      { type: "text", value: " na " },
      { type: "link", value: "caputino", href: "https://caputino.com.br/" },
      {
        type: "text",
        value:
          ". atuo como desenvolvedora full stack, trabalhando com  typescript, react, tailwindcss, node.js, etc.",
      },
    ],
  ] as const satisfies readonly (readonly ProseSegment[])[],
  experience: {
    title: "experiências acadêmicas",
    subtitle: [
      {
        type: "text",
        value: "esses são alguns dos projetos que desenvolvi na ",
      },
      { type: "bold", value: "faculdade" },
      {
        type: "text",
        value:
          " com cases reais.",
      },
    ] as const satisfies readonly ProseSegment[],
    items: [
      {
        title: "linkaid",
        icon: "https://api.iconify.design/mdi/notebook-outline.svg?color=%238fd4c5",
        body: [
          {
            type: "text",
            value: "ajudei a desenvolver o ",
          },
          {
            type: "link",
            value: "linkaid",
            href: "https://link-aid-connect.vercel.app/",
          },
          {
            type: "text",
            value: ", um projeto em parceria com a ",
          },
          { type: "bold", value: "fiap" },
          { type: "text", value: " para a " },
          {
            type: "link",
            value: "turma do bem",
            href: "https://turmadobem.org.br/",
          },
          {
            type: "text",
            value:
              ". criamos uma central de atendimento com triagem por inteligência artificial, para organizar as conversas da ong e transformar cada pedido em um fluxo claro, sem perder ninguém no caminho.",
          },
        ],
      },
      {
        title: "terranova",
        icon: "https://api.iconify.design/mdi/sprout.svg?color=%238fd4c5",
        body: [
          {
            type: "text",
            value: "também desenvolvi o ",
          },
          {
            type: "link",
            value: "terranova",
            href: "https://terra-nova-delta.vercel.app/",
          },
          {
            type: "text",
            value:
              ", uma plataforma de gestão rural pra ajudar produtores a entender e cuidar da propriedade sem se perder entre planilhas, apps e anotações de campo. a ideia foi juntar clima, água, solo e alertas em um lugar visual e fácil de acompanhar.",
          },
        ],
      },
    ] as const satisfies readonly {
      title: string;
      icon: string;
      body: readonly ProseSegment[];
    }[],
  },
} as const;
