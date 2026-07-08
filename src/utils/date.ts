export function formatPostDate(date: Date = new Date()) {
  const months = [
    'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
    'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
  ] as const

  const day = date.getDate()
  const suffix =
    day % 10 === 1 && day !== 11
      ? 'ST'
      : day % 10 === 2 && day !== 12
        ? 'ND'
        : day % 10 === 3 && day !== 13
          ? 'RD'
          : 'TH'

  return `${months[date.getMonth()]} ${day}${suffix}, ${date.getFullYear()}`
}

export function formatPostDateCompact(date: Date = new Date()) {
  const day = date.getDate()
  const month = date.getMonth() + 1
  const year = date.getFullYear() % 100

  return `${day}.${month}.${year}`
}
