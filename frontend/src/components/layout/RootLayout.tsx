import { type Location, Outlet, ScrollRestoration } from 'react-router'

import { Footer } from './Footer'
import { Navbar } from './Navbar'

/** Shell shared by every page: skip link, navbar, page content, footer. */
export function RootLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration getKey={scrollKey} />
    </div>
  )
}

/** Unique per full page load. */
const PAGE_LOAD_ID = Date.now().toString(36)

/**
 * The first history entry of every page load has the key "default", so by
 * default a fresh load would restore a scroll position saved for some other
 * page. Scoping that entry to this page load means fresh loads start at the
 * top, while in-app back/forward still restores positions.
 */
function scrollKey(location: Location): string {
  return location.key === 'default' ? `${location.pathname}#${PAGE_LOAD_ID}` : location.key
}
