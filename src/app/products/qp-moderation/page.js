// Server wrapper to provide metadata for the 'use client' Question Paper Moderation page
import QPModerationPage from './client-page'
import ProductAnswer from '../../../components/products/ProductAnswer'
import { qpModerationFaq, faqPageLd } from '../../../data/productFaq'

export const metadata = {
    title: { absolute: "AI Question Paper Moderation for Indian Universities" },
    description:
        "Question paper moderation from BigChalkBox: check a draft paper before the exam. Book a demo to see it on your own papers.",
    alternates: {
        canonical: 'https://bigchalkbox.com/products/qp-moderation',
    },
    openGraph: {
        title: "Question Paper Moderation | BigChalkBox",
        description:
            "Question paper moderation from BigChalkBox: check a draft paper before the exam. Book a demo to see it on your own papers.",
        url: 'https://bigchalkbox.com/products/qp-moderation',
        type: 'website',
        images: [
            {
                url: '/logo/og-image.png',
                width: 1200,
                height: 630,
                alt: 'Question Paper Moderation — AI Question Paper Audit by BigChalkBox',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: "Question Paper Moderation | BigChalkBox",
        description:
            "Question paper moderation from BigChalkBox: check a draft paper before the exam. Book a demo to see it on your own papers.",
        images: ['/logo/og-image.png'],
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'SoftwareApplication',
            name: 'Question Paper Moderation by BigChalkBox',
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web Browser',
            url: 'https://bigchalkbox.com/products/qp-moderation',
            description:
                "Question paper moderation from BigChalkBox: check a draft paper before the exam. Book a demo to see it on your own papers.",
            brand: { '@type': 'Brand', name: 'BigChalkBox' },
            publisher: {
                '@type': 'Organization',
                name: 'BCBX Innovations Private Limited',
                url: 'https://bigchalkbox.com',
            },
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://bigchalkbox.com' },
                { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://bigchalkbox.com/solutions' },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'Question Paper Moderation',
                    item: 'https://bigchalkbox.com/products/qp-moderation',
                },
            ],
        },
        faqPageLd(qpModerationFaq),
    ],
}

export default function QPModerationServerPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <QPModerationPage answer={<ProductAnswer faq={qpModerationFaq} />} />
        </>
    )
}
