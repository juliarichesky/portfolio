import { site } from './site'

export const heroEntryMeta = [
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
  {
    label: 'conquista',
    value: site.achievement,
    icon: 'award',
  },
] as const
