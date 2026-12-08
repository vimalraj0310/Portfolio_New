import { useEffect } from 'react'
import { absoluteUrl, upsertLink, upsertMeta } from '@/utils/seo'

interface SeoProps {
  title: string
  description: string
  /** Site path, e.g. "/projects/asset-tracking-management-system". */
  path: string
  noindex?: boolean
  type?: 'website' | 'article'
}

/**
 * Per-route document metadata. The static defaults (including Open Graph
 * image and JSON-LD) live in index.html so crawlers that don't run
 * JavaScript still see them.
 */
export function Seo({ title, description, path, noindex = false, type = 'website' }: SeoProps) {
  useEffect(() => {
    const url = absoluteUrl(path)
    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:type', type)
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertLink('canonical', url)
  }, [title, description, path, noindex, type])

  return null
}
