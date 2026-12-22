import { Link } from 'react-router'

import { LogoMark } from '@/components/brand/Logo'
import { Button } from '@/components/ui/button'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Page not found')

  return (
    <section className="container-page flex flex-1 flex-col items-center justify-center gap-5 bg-spotlight py-24 text-center">
      <LogoMark className="size-16" />
      <p className="font-heading text-7xl font-semibold text-brand-gradient">404</p>
      <h1 className="text-3xl font-semibold">This scene was cut</h1>
      <p className="max-w-md text-muted-foreground">
        The page you’re looking for doesn’t exist or has moved.
      </p>
      <Button asChild size="lg" className="rounded-full px-6">
        <Link to="/">Back to home</Link>
      </Button>
    </section>
  )
}
