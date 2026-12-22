import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { Link, NavLink } from 'react-router'

import { Logo } from '@/components/brand/Logo'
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
import { primaryNav } from '@/lib/navigation'
import { cn } from '@/lib/utils'

import { SearchBar } from './SearchBar'

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    'relative rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground',
    'after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:rounded-full after:bg-primary after:transition-transform after:duration-300',
    isActive ? 'text-foreground after:scale-x-100' : 'text-muted-foreground after:scale-x-0',
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled
          ? 'border-border bg-background/80 backdrop-blur-xl'
          : 'border-transparent bg-background/40 backdrop-blur-sm',
      )}
    >
      <div className="container-page flex h-16 items-center gap-4">
        <Logo compact />

        <nav aria-label="Primary" className="ml-4 hidden items-center gap-1 lg:flex">
          {primaryNav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <SearchBar className="hidden w-56 md:block xl:w-72" />

          <div className="hidden items-center gap-2 lg:flex">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Sign in</Link>
            </Button>
            <Button asChild size="sm" className="rounded-full px-4">
              <Link to="/register">Join free</Link>
            </Button>
          </div>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] border-border bg-surface-1 sm:max-w-sm">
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

              <nav aria-label="Mobile" className="flex flex-col gap-1 px-2">
                {primaryNav.map(({ label, to, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-base font-medium transition-colors',
                        isActive
                          ? 'bg-accent text-foreground'
                          : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground',
                      )
                    }
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    {label}
                  </NavLink>
                ))}
              </nav>

              <Separator className="mx-4 w-auto" />

              <div className="flex flex-col gap-2 px-4 pb-6">
                <Button asChild size="lg" onClick={() => setMenuOpen(false)}>
                  <Link to="/register">Join free</Link>
                </Button>
                <Button asChild variant="outline" size="lg" onClick={() => setMenuOpen(false)}>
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
