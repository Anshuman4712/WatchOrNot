import { Menu, UserRound } from 'lucide-react'
import { Link } from 'react-router'

import { Logo } from '@/components/brand/Logo'
import { Button } from '@/components/ui/button'

import { FiltersMenu } from './FiltersMenu'
import { GenreMenu } from './GenreMenu'
import { SearchBar } from './SearchBar'
import { SidebarNav } from './SidebarNav'

function SectionLabel({ children }: { children: string }) {
  return <p className="px-3 text-xs font-medium tracking-[0.15em] text-muted-foreground/70 uppercase">{children}</p>
}

/**
 * Desktop sidebar holding everything: logo, search, navigation, genres,
 * filters and the account area. The burger next to the logo closes it.
 */
export function Sidebar({ onClose }: { onClose: () => void }) {
  return (
    <aside
      aria-label="Sidebar"
      className="sticky top-0 hidden h-svh w-68 shrink-0 animate-in flex-col gap-7 overflow-y-auto border-r border-border bg-surface-1/40 px-4 py-6 duration-300 scrollbar-thin slide-in-from-left lg:flex"
    >
      <div className="flex items-center gap-2">
        <SidebarToggle label="Close sidebar" onClick={onClose} />
        <Logo />
      </div>

      <SearchBar />

      <div className="space-y-2">
        <SectionLabel>Menu</SectionLabel>
        <SidebarNav />
      </div>

      <div className="space-y-2">
        <SectionLabel>Discover</SectionLabel>
        <div className="flex flex-col gap-1">
          <GenreMenu />
          <FiltersMenu />
        </div>
      </div>

      {/* Account */}
      <div className="mt-auto space-y-3 rounded-2xl border border-border bg-surface-1 p-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-surface-3 text-muted-foreground">
            <UserRound className="size-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-medium">Guest</p>
            <p className="text-xs text-muted-foreground">Sign in to rate and review</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button asChild variant="outline" className="h-9 rounded-xl">
            <Link to="/login">Sign in</Link>
          </Button>
          <Button asChild className="h-9 rounded-xl">
            <Link to="/register">Join free</Link>
          </Button>
        </div>
      </div>
    </aside>
  )
}

/** Burger button that opens or closes the desktop sidebar. */
export function SidebarToggle({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="shrink-0 rounded-xl text-muted-foreground hover:bg-surface-2 hover:text-foreground"
    >
      <Menu className="size-5" />
    </Button>
  )
}
