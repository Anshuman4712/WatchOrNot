import { Link } from 'react-router'

import { Logo } from '@/components/brand/Logo'
import { primaryNav } from '@/lib/navigation'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface-1/60">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Discover. Review. Discuss. Decide. A home for people who take their movie nights
            seriously.
          </p>
        </div>

        <nav aria-label="Footer" className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground">Navigate</h2>
          <ul className="space-y-2 text-sm">
            {primaryNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-muted-foreground transition-colors hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground">Account</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/login" className="text-muted-foreground transition-colors hover:text-primary">
                Sign in
              </Link>
            </li>
            <li>
              <Link to="/register" className="text-muted-foreground transition-colors hover:text-primary">
                Create account
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {YEAR} WatchOrNot. All rights reserved.</p>
          <p>
            Movie data and images from{' '}
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noreferrer noopener"
              className="underline-offset-4 hover:text-primary hover:underline"
            >
              TMDB
            </a>
            . This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
      </div>
    </footer>
  )
}
