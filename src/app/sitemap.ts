import { MetadataRoute } from 'next';
import { getPublishedPosts } from '@/lib/api';
import { getAllActors } from '@/lib/actors';
import { NEIGHBORHOODS } from '@/lib/neighborhoods';

// Keep the sitemap in step with the daily drip: don't advertise a post URL
// before its publish date.
export const revalidate = 43200;

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://colivinginbrussels.com';

    // Static routes
    const routes = [
        { path: '', priority: 1.0, freq: 'daily' as const },
        { path: '/blog', priority: 0.9, freq: 'daily' as const },
        { path: '/actors', priority: 0.9, freq: 'daily' as const },
        { path: '/neighborhoods', priority: 0.9, freq: 'weekly' as const },
        { path: '/matchmaker', priority: 0.7, freq: 'monthly' as const },
        { path: '/about', priority: 0.5, freq: 'monthly' as const },
        { path: '/contact', priority: 0.5, freq: 'monthly' as const },
        { path: '/faq', priority: 0.8, freq: 'weekly' as const },
        { path: '/whats-on', priority: 0.8, freq: 'daily' as const },
        { path: '/advertise', priority: 0.7, freq: 'monthly' as const },
        { path: '/coliving-brussels', priority: 0.8, freq: 'weekly' as const },
        { path: '/coliving-brussels-expats', priority: 0.8, freq: 'weekly' as const },
        { path: '/coliving-brussels-prices', priority: 0.8, freq: 'weekly' as const },
        { path: '/shared-housing-brussels', priority: 0.8, freq: 'weekly' as const },
        { path: '/student-housing-brussels', priority: 0.8, freq: 'weekly' as const },
        { path: '/furnished-rooms-brussels', priority: 0.8, freq: 'weekly' as const },
        { path: '/short-stay-brussels', priority: 0.8, freq: 'weekly' as const },
        { path: '/eu-quarter-housing', priority: 0.8, freq: 'weekly' as const },
        { path: '/coliving-brussels-digital-nomads', priority: 0.8, freq: 'weekly' as const },
        { path: '/best-coliving-spaces-brussels', priority: 0.8, freq: 'weekly' as const },
        // French (bilingual) pages
        { path: '/fr', priority: 0.9, freq: 'weekly' as const },
        { path: '/fr/coliving-bruxelles', priority: 0.9, freq: 'weekly' as const },
        { path: '/fr/colocation-bruxelles', priority: 0.9, freq: 'weekly' as const },
        { path: '/fr/kot-bruxelles', priority: 0.85, freq: 'weekly' as const },
        { path: '/fr/prix-coliving-bruxelles', priority: 0.85, freq: 'weekly' as const },
        { path: '/fr/quartiers', priority: 0.8, freq: 'weekly' as const },
        { path: '/fr/faq', priority: 0.7, freq: 'weekly' as const },
        { path: '/fr/blog', priority: 0.8, freq: 'daily' as const },
        { path: '/fr/annoncer', priority: 0.6, freq: 'monthly' as const },
        { path: '/fr/a-propos', priority: 0.4, freq: 'monthly' as const },
        // Dutch (bilingual) pages
        { path: '/nl', priority: 0.9, freq: 'weekly' as const },
        { path: '/nl/coliving-brussel', priority: 0.9, freq: 'weekly' as const },
        { path: '/nl/samenhuizen-brussel', priority: 0.9, freq: 'weekly' as const },
        { path: '/nl/kot-brussel', priority: 0.85, freq: 'weekly' as const },
        { path: '/nl/prijzen-coliving-brussel', priority: 0.85, freq: 'weekly' as const },
        { path: '/nl/wijken', priority: 0.8, freq: 'weekly' as const },
        { path: '/nl/faq', priority: 0.7, freq: 'weekly' as const },
        { path: '/nl/blog', priority: 0.8, freq: 'daily' as const },
        { path: '/nl/adverteren', priority: 0.6, freq: 'monthly' as const },
        { path: '/nl/over-ons', priority: 0.4, freq: 'monthly' as const },
        // Spanish (multilingual) pages
        { path: '/es', priority: 0.9, freq: 'weekly' as const },
        { path: '/es/coliving-bruselas', priority: 0.9, freq: 'weekly' as const },
        { path: '/es/piso-compartido-bruselas', priority: 0.9, freq: 'weekly' as const },
        { path: '/es/habitacion-estudiante-bruselas', priority: 0.85, freq: 'weekly' as const },
        { path: '/es/precios-coliving-bruselas', priority: 0.85, freq: 'weekly' as const },
        { path: '/es/barrios', priority: 0.8, freq: 'weekly' as const },
        { path: '/es/faq', priority: 0.7, freq: 'weekly' as const },
        { path: '/es/blog', priority: 0.8, freq: 'daily' as const },
        { path: '/es/anunciar', priority: 0.6, freq: 'monthly' as const },
        { path: '/es/sobre-nosotros', priority: 0.4, freq: 'monthly' as const },
    ].map(({ path, priority, freq }) => ({
        url: `${baseUrl}${path}`,
        lastModified: new Date(),
        changeFrequency: freq,
        priority,
    }));

    // Dynamic Blog Posts, per locale (published only, future drip posts stay
    // out until live). EN lives at /blog/<slug>; FR/NL/ES at /<loc>/blog/<slug>
    // with their own localized slugs.
    const blogRoutes = [
        { loc: 'en', prefix: '' },
        { loc: 'fr', prefix: '/fr' },
        { loc: 'nl', prefix: '/nl' },
        { loc: 'es', prefix: '/es' },
    ].flatMap(({ loc, prefix }) =>
        getPublishedPosts(['slug', 'date'], loc).map((post) => ({
            url: `${baseUrl}${prefix}/blog/${post.slug}`,
            lastModified: new Date(post.date!),
            changeFrequency: 'weekly' as const,
            priority: prefix === '' ? 0.8 : 0.75,
        })),
    );

    // Dynamic Actors
    const actors = getAllActors();
    const actorRoutes = actors.map((actor) => ({
        url: `${baseUrl}/actors/${actor.id}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }));

    // Dynamic Neighborhoods
    const neighborhoodRoutes = NEIGHBORHOODS.map((hood) => ({
        url: `${baseUrl}/neighborhoods/${hood.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.85,
    }));

    // Coliving-by-neighborhood landing pages (EN + FR/NL/ES)
    const colivingHoodRoutes = NEIGHBORHOODS.flatMap((hood) =>
        ['', '/fr', '/nl', '/es'].map((prefix) => ({
            url: `${baseUrl}${prefix}/coliving/${hood.slug}`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: prefix === '' ? 0.85 : 0.8,
        })),
    );

    // Legal pages (EN + FR/NL/ES)
    const legalRoutes = ['', '/fr', '/nl', '/es'].flatMap((prefix) =>
        ['/privacy', '/terms'].map((path) => ({
            url: `${baseUrl}${prefix}${path}`,
            lastModified: new Date(),
            changeFrequency: 'yearly' as const,
            priority: 0.3,
        })),
    );

    // Localized contact pages (EN /contact already in the static routes above)
    const contactRoutes = ['/fr', '/nl', '/es'].map((prefix) => ({
        url: `${baseUrl}${prefix}/contact`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.5,
    }));

    // Coliving-by-persona landing pages (EN + FR/NL/ES)
    const personaSlugs = ['students', 'interns', 'digital-nomads', 'young-professionals', 'couples', 'expats'];
    const personaRoutes = personaSlugs.flatMap((slug) =>
        ['', '/fr', '/nl', '/es'].map((prefix) => ({
            url: `${baseUrl}${prefix}/coliving-brussels-for/${slug}`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: prefix === '' ? 0.85 : 0.8,
        })),
    );

    return [...routes, ...blogRoutes, ...actorRoutes, ...neighborhoodRoutes, ...colivingHoodRoutes, ...personaRoutes, ...legalRoutes, ...contactRoutes];
}
