import type { SearchItem } from '@/data/searchIndex'

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
}

export function searchItems(query: string, items: SearchItem[]) {
  const normalized = normalize(query.trim())

  if (!normalized) {
    return items.filter((item) =>
      ['página', 'post', 'projeto'].includes(item.category),
    ).slice(0, 6)
  }

  return items
    .map((item) => {
      const haystack = normalize(
        [item.title, item.excerpt, item.category, ...item.keywords].join(' '),
      )
      const index = haystack.indexOf(normalized)
      const score =
        index === -1
          ? 0
          : normalize(item.title).startsWith(normalized)
            ? 3
            : normalize(item.title).includes(normalized)
              ? 2
              : 1

      return { item, score }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item)
    .slice(0, 10)
}
