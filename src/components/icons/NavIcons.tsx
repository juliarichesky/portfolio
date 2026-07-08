type IconProps = {
  className?: string
}

export function CertificateIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm-2.5 11.5L7 22l5-2.5L17 22l-2.5-8.5H9.5z" />
    </svg>
  )
}

export function ResumeIcon({ className = 'size-5' }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
    </svg>
  )
}
