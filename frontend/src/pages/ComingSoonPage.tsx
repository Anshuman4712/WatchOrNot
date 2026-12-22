import { Hammer } from 'lucide-react'
import { Link } from 'react-router'

import { EmptyState } from '@/components/common/EmptyState'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

interface ComingSoonPageProps {
  title: string
  description: string
  /** Development stage that delivers this page. */
  stage: number
}

/**
 * Route shell for pages built in a later development stage, so navigation
 * works end to end without fake functionality.
 */
export function ComingSoonPage({ title, description, stage }: ComingSoonPageProps) {
  useDocumentTitle(title)

  return (
    <>
      <PageHeader title={title} description={description} />
      <section className="container-page py-16">
        <EmptyState
          icon={Hammer}
          title="This page is on its way"
          description={`It’s being built in development stage ${stage}. Check back soon.`}
          action={
            <Button asChild variant="outline">
              <Link to="/">Back to home</Link>
            </Button>
          }
        />
      </section>
    </>
  )
}
