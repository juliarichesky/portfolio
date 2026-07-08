import type { ReactNode } from 'react'
import { CertificateIcon, EmailIcon, ResumeIcon } from '@/components/icons'

export const navIconGridClass = 'size-5 shrink-0'
export const navIconMenuClass = 'size-4 shrink-0'

export const navIcons: Record<string, ReactNode> = {
  início: (
    <svg aria-hidden viewBox="0 0 24 24" className={navIconGridClass} fill="currentColor">
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </svg>
  ),
  sobre: (
    <svg aria-hidden viewBox="0 0 24 24" className={navIconGridClass} fill="currentColor">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  ),
  projetos: (
    <svg aria-hidden viewBox="0 0 24 24" className={navIconGridClass} fill="currentColor">
      <path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z" />
    </svg>
  ),
  contato: <EmailIcon className={navIconGridClass} />,
  certificados: <CertificateIcon className={navIconGridClass} />,
  currículo: <ResumeIcon className={navIconGridClass} />,
}
