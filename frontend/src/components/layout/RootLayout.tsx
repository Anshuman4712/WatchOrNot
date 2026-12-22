import { useEffect, useState } from 'react'
import { type Location, Outlet, ScrollRestoration } from 'react-router'

import { Footer } from './Footer'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'

/** App shell shared by every page: sidebar (desktop), top bar, page content, footer. */
export function RootLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(readSidebarOpen)

  // Remember the choice between visits.
  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_KEY, sidebarOpen ? '1' : '0')
    } catch {
      // Storage can be blocked (e.g. private mode); the default is fine then.
    }
  }, [sidebarOpen])

  return (
    <div className="flex min-h-svh bg-background text-foreground">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      {sidebarOpen && <Sidebar onClose={() => setSidebarOpen(false)} />}
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar sidebarOpen={sidebarOpen} onOpenSidebar={() => setSidebarOpen(true)} />
        <main id="main" className="flex flex-1 flex-col">
          <Outlet />
        </main>
        <Footer />
      </div>
      <ScrollRestoration getKey={scrollKey} />
    </div>
  )
}

const SIDEBAR_KEY = 'won:sidebar-open'

function readSidebarOpen(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_KEY) !== '0'
  } catch {
    return true
  }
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
