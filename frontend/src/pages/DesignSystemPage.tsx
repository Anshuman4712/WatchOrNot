import type { ReactNode } from 'react'
import { Bookmark, Plus, RefreshCw, Search } from 'lucide-react'

import { Logo, LogoMark } from '@/components/brand/Logo'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { PageHeader } from '@/components/common/PageHeader'
import { SectionHeader } from '@/components/common/SectionHeader'
import { Spinner } from '@/components/common/Spinner'
import { MovieCard } from '@/components/movie/MovieCard'
import { MovieGrid } from '@/components/movie/MovieGrid'
import { RatingBadge } from '@/components/movie/RatingBadge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useBackendHealth } from '@/hooks/useBackendHealth'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import type { MovieSummary } from '@/types/movie'

const brandColors = [
  { name: 'Gold', token: 'brand-gold', hex: '#FDCF46', className: 'bg-brand-gold' },
  { name: 'Amber', token: 'brand-amber', hex: '#F8A828', className: 'bg-brand-amber' },
  { name: 'Orange', token: 'brand-orange', hex: '#E7731B', className: 'bg-brand-orange' },
  { name: 'Ember', token: 'brand-ember', hex: '#CE5716', className: 'bg-brand-ember' },
  { name: 'Rust', token: 'brand-rust', hex: '#8A3106', className: 'bg-brand-rust' },
]

const surfaces = [
  { name: 'Background', className: 'bg-background' },
  { name: 'Surface 1', className: 'bg-surface-1' },
  { name: 'Surface 2', className: 'bg-surface-2' },
  { name: 'Surface 3', className: 'bg-surface-3' },
  { name: 'Accent', className: 'bg-accent' },
]

/**
 * Component sample cards for this preview. They are NOT movie data: titles are
 * generic and there are no posters. Real pages use TMDB data.
 */
const sampleCard = (card: Pick<MovieSummary, 'id' | 'title' | 'posterUrl' | 'releaseYear' | 'rating'>): MovieSummary => ({
  overview: '',
  backdropUrl: null,
  releaseDate: null,
  voteCount: 0,
  genreIds: [],
  ...card,
})

const sampleCards: MovieSummary[] = [
  sampleCard({ id: -1, title: 'Card with rating', posterUrl: null, releaseYear: 2026, rating: 8.4 }),
  sampleCard({ id: -2, title: 'Card without rating', posterUrl: null, releaseYear: 2025, rating: null }),
  sampleCard({ id: -3, title: 'A much longer card title that is truncated to one line', posterUrl: null, releaseYear: null, rating: 6.1 }),
  sampleCard({ id: -4, title: 'Broken image falls back', posterUrl: '/missing-poster.jpg', releaseYear: 2024, rating: 9.2 }),
]

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-5 border-t border-border py-12 first:border-t-0">
      <h2 className="text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  )
}

/** Development-only living style guide (route: /design). */
export function DesignSystemPage() {
  useDocumentTitle('Design system')
  const { state, retry } = useBackendHealth()

  return (
    <>
      <PageHeader
        eyebrow="Development only"
        title="Design system"
        description="Tokens and components that every WatchOrNot page is built from. This page is not included in production builds."
      />

      <div className="container-page pb-16">
        <Block title="Brand">
          <div className="flex flex-wrap items-center gap-8">
            <Logo asLink={false} />
            <LogoMark className="size-16" />
            <span className="font-heading text-3xl font-semibold text-brand-gradient">Brand gradient text</span>
            <div className="h-12 w-48 rounded-xl bg-brand-gradient" />
          </div>
        </Block>

        <Block title="Colour">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {brandColors.map((color) => (
              <div key={color.token} className="space-y-2">
                <div className={`h-20 rounded-xl ring-1 ring-border ${color.className}`} />
                <p className="text-sm font-medium">{color.name}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  {color.hex} · {color.token}
                </p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {surfaces.map((surface) => (
              <div key={surface.name} className="space-y-2">
                <div className={`h-14 rounded-xl ring-1 ring-border ${surface.className}`} />
                <p className="text-sm text-muted-foreground">{surface.name}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Typography">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">Eyebrow · Geist</p>
            <h1 className="text-5xl font-semibold">Heading 1 · Outfit</h1>
            <h2 className="text-3xl font-semibold">Heading 2 · Outfit</h2>
            <h3 className="text-xl font-semibold">Heading 3 · Outfit</h3>
            <p className="max-w-2xl leading-relaxed">
              Body text is set in Geist for clarity at small sizes. Headings use Outfit, a geometric face that
              echoes the round emblem.
            </p>
            <p className="text-sm text-muted-foreground">Muted supporting text for metadata and captions.</p>
          </div>
        </Block>

        <Block title="Buttons">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
            <Button size="lg" className="rounded-full px-6">
              <Plus /> Pill CTA
            </Button>
            <Button size="icon" variant="outline" aria-label="Add to watchlist">
              <Bookmark />
            </Button>
            <Button disabled>Disabled</Button>
          </div>
        </Block>

        <Block title="Badges & ratings">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Action</Badge>
            <Badge variant="secondary">Drama</Badge>
            <Badge variant="outline">Sci-Fi</Badge>
            <RatingBadge value={8.7} />
            <RatingBadge value={5.2} size="md" />
            <RatingBadge value={null} />
          </div>
        </Block>

        <Block title="Inputs">
          <div className="grid max-w-md gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search movies…" className="rounded-full pl-9" aria-label="Search example" />
            </div>
            <Input placeholder="Default input" aria-label="Default input example" />
            <Input placeholder="Invalid input" aria-invalid="true" aria-label="Invalid input example" />
            <Input placeholder="Disabled input" disabled aria-label="Disabled input example" />
          </div>
        </Block>

        <Block title="Movie cards">
          <p className="text-sm text-muted-foreground">
            Component samples only — no posters or real titles. Cards fill with TMDB data in Stage 4.
          </p>
          <SectionHeader title="Section header" description="With description and a link" action={{ label: 'See all', to: '/explore' }} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-6">
            {sampleCards.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </Block>

        <Block title="Loading states">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Spinner /> Spinner
          </div>
          <MovieGrid isLoading skeletonCount={6} />
        </Block>

        <Block title="Empty & error states">
          <div className="grid gap-6 lg:grid-cols-2">
            <MovieGrid movies={[]} />
            <ErrorState message="The server took too long to respond." onRetry={() => undefined} />
          </div>
          <EmptyState
            icon={Bookmark}
            title="Your watchlist is empty"
            description="Save movies you want to see and they’ll show up here."
            action={<Button>Browse movies</Button>}
          />
        </Block>

        <Block title="Backend connection">
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-surface-1 p-5 text-sm">
            {state.status === 'loading' && <Spinner label="Checking API" />}
            {state.status === 'online' && (
              <span className="inline-flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Connected to {state.data.service} v{state.data.version}
              </span>
            )}
            {state.status === 'offline' && (
              <>
                <span className="inline-flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-destructive" aria-hidden="true" />
                  {state.error}
                </span>
                <Button size="sm" variant="outline" onClick={retry}>
                  <RefreshCw /> Retry
                </Button>
              </>
            )}
          </div>
        </Block>
      </div>
    </>
  )
}
