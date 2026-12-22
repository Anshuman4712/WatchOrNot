import { Outlet } from 'react-router'

/** Top-level layout shared by every page. Navigation and footer arrive in Stage 2. */
export function RootLayout() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <Outlet />
    </div>
  )
}
