import type { ReactNode } from 'react'
import { FloatingControls } from './FloatingControls'
import { MobileNav } from './MobileNav'
import { Sidebar } from './Sidebar'

type LayoutProps = {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-bg">
      <MobileNav />
      <FloatingControls />

      <div className="mx-auto flex max-w-[1080px] flex-col gap-8 px-5 pb-6 pt-0 md:flex-row md:gap-10 md:px-8 md:py-10">
        <Sidebar />
        <main className="min-w-0 flex-1 space-y-10 pt-0 md:space-y-12 md:pt-2">
          {children}
        </main>
      </div>
    </div>
  )
}
