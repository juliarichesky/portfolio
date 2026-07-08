type BioTextProps = {
  text: string
  className?: string
}

export function BioText({ text, className }: BioTextProps) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)

  return (
    <p className={className ?? 'text-sm leading-relaxed text-muted'}>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={index} className="font-semibold text-fg">
              {part.slice(2, -2)}
            </strong>
          )
        }
        return <span key={index}>{part}</span>
      })}
    </p>
  )
}
