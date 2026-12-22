import { useEffect } from 'react'

const SITE_NAME = 'WatchOrNot'

/** Sets the browser tab title, e.g. "About · WatchOrNot". */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} — Discover. Review. Discuss. Decide.`
  }, [title])
}
