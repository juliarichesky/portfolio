import { proseStyles, type ProseSegment } from '@/constants/proseStyles'

type AboutRichTextProps = {
  segments: readonly ProseSegment[]
}

export function AboutRichText({ segments }: AboutRichTextProps) {
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.type === 'text') {
          return <span key={index}>{segment.value}</span>
        }

        if (segment.type === 'bold') {
          return (
            <strong key={index} className={proseStyles.bold.className}>
              {segment.value}
            </strong>
          )
        }

        if (segment.type === 'italic') {
          return (
            <em key={index} className={proseStyles.italic.className}>
              {segment.value}
            </em>
          )
        }

        if (segment.type === 'strike') {
          return (
            <span key={index} className={proseStyles.strike.className}>
              {segment.value}
            </span>
          )
        }

        if (segment.type === 'link') {
          return (
            <a
              key={index}
              href={segment.href}
              target="_blank"
              rel="noreferrer"
              className="prose-link"
            >
              {segment.value}
            </a>
          )
        }

        return (
          <span key={index} className={proseStyles.tones[segment.tone].className}>
            {segment.value}
          </span>
        )
      })}
    </>
  )
}

export function aboutSegmentsToText(segments: readonly ProseSegment[]) {
  return segments.map((segment) => segment.value).join('')
}
