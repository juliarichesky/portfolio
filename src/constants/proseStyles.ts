export type ProseTone = 'link' | 'accent' | 'alt'

export type ProseSegment =
  | { type: 'text'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'italic'; value: string }
  | { type: 'strike'; value: string }
  | { type: 'color'; value: string; tone: ProseTone }
  | { type: 'link'; value: string; href: string }

export const proseStyles = {
  bold: {
    className: 'prose-bold',
    color: 'accent',
    hoverColor: 'link',
  },
  italic: {
    className: 'prose-italic',
  },
  strike: {
    className: 'prose-strike',
    color: 'accent',
    hoverColor: 'link',
  },
  tones: {
    link: {
      className: 'prose-color prose-color--link',
      label: 'verde',
    },
    accent: {
      className: 'prose-color prose-color--accent',
      label: 'rosa',
    },
    alt: {
      className: 'prose-color prose-color--alt',
      label: 'azul',
    },
  },
} as const satisfies {
  bold: { className: string; color: ProseTone; hoverColor: ProseTone }
  italic: { className: string }
  strike: { className: string; color: ProseTone; hoverColor: ProseTone }
  tones: Record<ProseTone, { className: string; label: string }>
}
