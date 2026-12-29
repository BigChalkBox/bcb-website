export const dynamic = 'force-static';

import { articles } from './blog/articles'

export default function sitemap() {
    const baseUrl = 'https://bigchalkbox.com'

    return [
        {
            url: baseUrl,
            lastModified: new Date('2026-12-29'),
            changeFrequency: 'weekly',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/solutions`,
            lastModified: new Date('2026-12-29'),
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/products/dases`,
            lastModified: new Date('2026-12-29'),
            changeFrequency: 'monthly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/products/qp-moderation`,
            lastModified: new Date('2026-12-29'),
            changeFrequency: 'monthly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/products/qp-generation`,
            lastModified: new Date('2026-12-29'),
            changeFrequency: 'monthly',
            priority: 0.85,
        },

        {
            url: `${baseUrl}/products/reports`,
            lastModified: new Date('2026-12-29'),
            changeFrequency: 'monthly',
            priority: 0.85,
        },
        {
            url: `${baseUrl}/pricing`,
            lastModified: new Date('2026-12-29'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date('2026-12-29'),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/careers`,
            lastModified: new Date('2026-12-29'),
            changeFrequency: 'monthly',
            priority: 0.5,
        },
        {
            url: `${baseUrl}/tools/co-po-attainment-calculator`,
            lastModified: new Date('2026-12-21'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/tools/rubric-template-generator`,
            lastModified: new Date('2026-12-21'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/tools/question-paper-blueprint-builder`,
            lastModified: new Date('2026-12-21'),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/blog`,
            lastModified: new Date('2026-12-29'),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        // Each post's own updatedAt, so lastmod changes only when the post does
        ...articles.map(a => ({
            url: `${baseUrl}/blog/${a.slug}`,
            lastModified: new Date(a.updatedAt || a.publishedAt),
            changeFrequency: 'monthly',
            priority: 0.7,
        })),
    ]
}
