import { createBrowserRouter, type RouteObject } from 'react-router'

import { RootLayout } from '@/components/layout/RootLayout'
import { AboutPage } from '@/pages/AboutPage'
import { ComingSoonPage } from '@/pages/ComingSoonPage'
import { ExplorePage } from '@/pages/ExplorePage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

const pageRoutes: RouteObject[] = [
  { index: true, element: <HomePage /> },
  { path: 'about', element: <AboutPage /> },
  { path: 'explore', element: <ExplorePage /> },

  // Route shells for pages delivered in later stages.
  {
    path: 'search',
    element: (
      <ComingSoonPage title="Search" description="Search results for movies across TMDB." stage={4} />
    ),
  },
  {
    path: 'movies/:movieId',
    element: (
      <ComingSoonPage
        title="Movie details"
        description="Cast, crew, community ratings, reviews and similar movies."
        stage={4}
      />
    ),
  },
  {
    path: 'login',
    element: <ComingSoonPage title="Sign in" description="Welcome back to WatchOrNot." stage={6} />,
  },
  {
    path: 'register',
    element: (
      <ComingSoonPage title="Create your account" description="Join the WatchOrNot community." stage={6} />
    ),
  },
  {
    path: 'watchlist',
    element: (
      <ComingSoonPage title="Your watchlist" description="Movies you’ve saved for later." stage={8} />
    ),
  },
]

// The living style guide is only available while developing.
if (import.meta.env.DEV) {
  pageRoutes.push({
    path: 'design',
    lazy: async () => {
      const { DesignSystemPage } = await import('@/pages/DesignSystemPage')
      return { Component: DesignSystemPage }
    },
  })
}

pageRoutes.push({ path: '*', element: <NotFoundPage /> })

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: pageRoutes,
  },
])
