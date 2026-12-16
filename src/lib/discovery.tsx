import type { Metadata } from 'next'

export const home = 'https://grmcuts.com/'
const image = `${home}images/og-banner.jpg`

export function pageMetadata(path: string, title: string, description: string): Metadata {
    const url = home + path
    return {
        title, description,
        alternates: { canonical: url },
        openGraph: {
            url, title, description: path ? description : 'Sharp cuts. Clean finish. Book your appointment today.',
            siteName: 'GRMCUTS', locale: 'en_US', type: 'website',
            images: [{ url: image, width: 1024, height: 1024, alt: 'GRMCUTS' }],
        },
        twitter: {
            card: 'summary_large_image', title, images: [image],
            description: path ? description : 'Sharp cuts. Clean finish. Book now.',
        },
    }
}

export function BusinessGraph({ services }: { services?: { id: string; name: string }[] }) {
    const business = { '@id': `${home}#business` }
    const url = services ? `${home}services` : home
    const graph = [
        {
            ...business, '@type': 'HairSalon', name: 'GrmCutz', url: home,
            address: {
                '@type': 'PostalAddress', streetAddress: '9242 Church St',
                addressLocality: 'Manassas', addressRegion: 'VA', postalCode: '20110',
            },
        },
        { '@type': 'WebSite', '@id': `${home}#site`, url: home, name: 'GRMCUTS', publisher: business },
        {
            '@type': 'WebPage', '@id': `${url}#page`, url, about: business,
            isPartOf: { '@id': `${home}#site` },
            mainEntity: services?.map(({ id }) => ({ '@id': `${url}#service-${id}` })) ?? business,
        },
        ...(services ?? []).map(({ id, name }) => ({
            '@type': 'Service', '@id': `${url}#service-${id}`, name, provider: business,
        })),
    ]
    const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }} />
}
