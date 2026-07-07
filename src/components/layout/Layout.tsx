import type { ReactNode } from 'react'
import { SearchResults } from '@/components/search'
import { SearchProvider, useSearch } from '@/hooks/useSearch'
import { cn } from '@/utils'
import { FloatingControls } from './FloatingControls'
import { MobileNav } from './MobileNav'
import { Sidebar } from './Sidebar'

type LayoutContentProps = {
  children: ReactNode
}

function LayoutContent({ children }: LayoutContentProps) {
  const { isActive } = useSearch()

  return (
    <div className="min-h-screen bg-bg">
      <MobileNav />
      <FloatingControls />

      <div className="mx-auto flex max-w-[1080px] flex-col gap-8 px-5 py-6 md:flex-row md:gap-10 md:px-8 md:py-10">
        <Sidebar />
        <main className="min-w-0 flex-1 pt-2">
          <div
            className={cn('space-y-6', isActive && 'hidden')}
            aria-hidden={isActive}
          >
            {children}
          </div>
          {isActive && <SearchResults />}
        </main>
      </div>
    </div>
  )
}

type LayoutProps = {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <SearchProvider>
      <LayoutContent>{children}</LayoutContent>
    </SearchProvider>
  )
}
