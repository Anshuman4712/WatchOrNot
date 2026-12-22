import { Bookmark, Compass, MessagesSquare, Star } from 'lucide-react'
import { Link } from 'react-router'

import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

const features = [
  {
    icon: Compass,
    title: 'Discover what’s worth watching',
    text: 'Browse trending, popular, top-rated and upcoming films, filter by genre and search the whole catalogue.',
  },
  {
    icon: Star,
    title: 'Rate and review',
    text: 'Score movies out of 10 and share honest reviews. Community averages show what people really think.',
  },
  {
    icon: MessagesSquare,
    title: 'Join the conversation',
    text: 'Like reviews, reply with comments and follow the tastes of other movie lovers through their profiles.',
  },
  {
    icon: Bookmark,
    title: 'Keep your watchlist',
    text: 'Save films for later, mark them as watched and build a personal collection of everything you’ve seen.',
  },
]

export function AboutPage() {
  useDocumentTitle('About')

  return (
    <>
      <PageHeader
        eyebrow="About WatchOrNot"
        title="Your next favourite film is a decision away."
        description="WatchOrNot brings together the discovery of a movie database and the warmth of a film-loving community, so deciding what to watch is the easy part."
      />

      <section className="container-page py-16">
        <ul className="grid gap-5 md:grid-cols-2">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 rounded-2xl border border-border bg-surface-1 p-6">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">{title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-8 rounded-2xl border border-border bg-surface-1 p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold">Powered by TMDB</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Movie titles, posters, cast and other details come from The Movie Database (TMDB). Reviews,
              ratings and watchlists are created by the WatchOrNot community. This product uses the TMDB API
              but is not endorsed or certified by TMDB.
            </p>
          </div>
          <Button asChild size="lg" className="rounded-full px-6">
            <Link to="/explore">Start exploring</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
