import type { MetadataRoute } from 'next'
import { home } from '@/lib/discovery'

export default function sitemap(): MetadataRoute.Sitemap {
    // Only the public landing page and service menu, not demo pages or the booking redirect.
    return [{ url: home }, { url: `${home}services` }]
}
