import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { Link } from 'react-router'

import { Logo } from '@/components/brand/Logo'
import { GenreChips } from '@/components/movie/GenreChips'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useGenres } from '@/hooks/useMovies'
import { exploreUrl } from '@/lib/discover'
import { cn } from '@/lib/utils'

import { FiltersForm } from './FiltersForm'
import { SearchBar } from './SearchBar'
import { SidebarToggle } from './Sidebar'
import { SidebarNav } from './SidebarNav'

interface TopBarProps {
  /** Whether the desktop sidebar is open. The bar is hidden on desktop while it is. */
  sidebarOpen: boolean
  onOpenSidebar: () => void
}

/**
 * Sticky top bar. Always shown on phones and tablets; on desktop it only
 * appears while the sidebar is closed, with a burger to bring it back.
 */
export function TopBar({ sidebarOpen, onOpenSidebar }: TopBarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const genres = useGenres()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-[background-color,box-shadow] duration-300',
        sidebarOpen && 'lg:hidden',
        scrolled ? 'bg-background/85 shadow-[0_1px_0_var(--border)] backdrop-blur-xl' : 'bg-background',
      )}
    >
      <div className="container-page flex h-16 items-center gap-3">
        <div className="hidden lg:block">
          <SidebarToggle label="Open sidebar" onClick={onOpenSidebar} />
        </div>
        <Logo compact />

        <div className="ml-auto flex items-center gap-2">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="rounded-xl bg-surface-1 lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[85vw] gap-5 overflow-y-auto border-border bg-background sm:max-w-sm">
              <SheetHeader className="pb-0">
                <SheetTitle asChild>
                  <div>
                    <Logo asLink={false} />
                  </div>
                </SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </SheetHeader>

              <div className="px-4">
                <SearchBar onSubmitted={() => setMenuOpen(false)} />
              </div>

              <div className="px-2">
                <SidebarNav onNavigate={() => setMenuOpen(false)} />
              </div>

              <Separator className="mx-4 w-auto" />

              <section className="space-y-3 px-4" aria-label="Genres">
                <h2 className="text-xs font-medium tracking-[0.15em] text-muted-foreground/70 uppercase">Genres</h2>
                {/* Close the menu when a genre link is followed. */}
                <div onClick={(event) => (event.target as HTMLElement).closest('a') && setMenuOpen(false)}>
                  <GenreChips
                    genres={genres.data}
                    isLoading={!genres.data && !genres.error}
                    hrefFor={(genre) => (genre ? exploreUrl({ genre: genre.id }) : '/explore')}
                    size="sm"
                  />
                </div>
              </section>

              <Separator className="mx-4 w-auto" />

              <section className="space-y-3 px-4" aria-label="Filters">
                <h2 className="text-xs font-medium tracking-[0.15em] text-muted-foreground/70 uppercase">Filters</h2>
                {menuOpen && <FiltersForm onDone={() => setMenuOpen(false)} />}
              </section>

              <Separator className="mx-4 w-auto" />

              <div className="flex flex-col gap-2 px-4 pb-6">
                <Button asChild size="lg" className="h-10 rounded-xl" onClick={() => setMenuOpen(false)}>
                  <Link to="/register">Join free</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-10 rounded-xl" onClick={() => setMenuOpen(false)}>
                  <Link to="/login">Sign in</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
