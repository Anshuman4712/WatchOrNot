import { ArrowRight, Compass } from 'lucide-react'
import { Link } from 'react-router'

import { LogoMark } from '@/components/brand/Logo'
import { Button } from '@/components/ui/button'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

const pillars = [
  { title: 'Discover', text: 'Trending, popular, top-rated and upcoming films in one place.' },
  { title: 'Review', text: 'Rate movies out of 10 and write reviews that help others choose.' },
  { title: 'Discuss', text: 'Like and comment on reviews from a community of movie lovers.' },
  { title: 'Decide', text: 'Keep a watchlist and know exactly what to watch tonight.' },
]

/**
 * Temporary homepage hero built on the Stage 2 design system.
 * Real movie rows (trending, popular…) are added in Stage 3.
 */
export function HomePage() {
  useDocumentTitle()

  return (
    <>
      <section className="relative overflow-hidden bg-spotlight">
        <div className="container-page flex flex-col items-center py-20 text-center sm:py-28">
          <LogoMark className="mb-8 size-20 animate-fade-up sm:size-24" />
          <h1 className="animate-fade-up text-5xl font-semibold [animation-delay:80ms] sm:text-7xl">
            Watch<span className="text-brand-gradient">Or</span>Not
          </h1>
          <p className="mt-5 max-w-xl animate-fade-up text-lg text-muted-foreground [animation-delay:160ms] sm:text-xl">
            Discover. Review. Discuss. Decide.
          </p>
          <div className="mt-10 flex animate-fade-up flex-wrap justify-center gap-3 [animation-delay:240ms]">
            <Button asChild size="lg" className="h-11 rounded-full px-6 text-base">
              <Link to="/explore">
                <Compass /> Explore movies
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 rounded-full px-6 text-base">
              <Link to="/register">
                Join the community <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <li
              key={pillar.title}
              className="group rounded-2xl border border-border bg-surface-1 p-6 transition-colors duration-300 hover:border-primary/30 hover:bg-surface-2"
            >
              <span className="font-heading text-sm font-semibold text-primary">0{index + 1}</span>
              <h2 className="mt-2 text-xl font-semibold">{pillar.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
