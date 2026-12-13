// Server wrapper to provide metadata for the 'use client' Question Paper Generation page
import QPGenerationPage from './client-page'

export const metadata = {
    title: { absolute: "Question Paper Generator: Blueprint, Set A/B | BigChalkBox" },
    description:
        "Set a blueprint with an easy, medium and hard split, Bloom's levels and unit shares. Get Set A and Set B in ten question formats.",
    alternates: {
        canonical: 'https://bigchalkbox.com/products/qp-generation',
    },
    openGraph: {
        title: "Question Paper Generator: Blueprint, Set A/B | BigChalkBox",
        description: "Set a blueprint with an easy, medium and hard split, Bloom's levels and unit shares. Get Set A and Set B in ten question formats.",
        url: 'https://bigchalkbox.com/products/qp-generation',
        type: 'website',
        images: [
            {
                url: '/logo/og-image.png',
                width: 1200,
                height: 630,
                alt: 'Question Paper Generation — AI Question Paper Generator by BigChalkBox',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: "Question Paper Generator: Blueprint, Set A/B | BigChalkBox",
        description: "Set a blueprint with an easy, medium and hard split, Bloom's levels and unit shares. Get Set A and Set B in ten question formats.",
        images: ['/logo/og-image.png'],
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'SoftwareApplication',
            name: 'Question Paper Generation by BigChalkBox',
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web Browser',
            url: 'https://bigchalkbox.com/products/qp-generation',
            description:
                "Generates a question paper from the syllabus and a blueprint (easy/medium/hard split, Bloom's levels, share per unit, each totalling 100%), with a per-question table, Set A and Set B, ten question formats, and a printable paper with marks and the course outcome where mapped.",
            brand: { '@type': 'Brand', name: 'BigChalkBox' },
            publisher: {
                '@type': 'Organization',
                name: 'BCBX Innovations Private Limited',
                url: 'https://bigchalkbox.com',
            },
            featureList: [
                'Syllabus-aware question generation from uploaded curriculum',
                "Bloom's levels set in the blueprint",
                'Set A and Set B',
                'Difficulty curve builder (easy/medium/hard ratios)',
                'Printable paper with marks and the course outcome where mapped',
                'Faculty review and approve each question',
            ],
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://bigchalkbox.com' },
                { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://bigchalkbox.com/solutions' },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'Question Paper Generation',
                    item: 'https://bigchalkbox.com/products/qp-generation',
                },
            ],
        },
        {
            '@type': 'FAQPage',
            mainEntity: [
                {
                    '@type': 'Question',
                    name: "How does the AI know our specific syllabus?",
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: "You upload the syllabus, and BigChalkBox reads its units and outcomes. The blueprint sets each unit's share of the paper, totalling 100%.",
                    },
                },
                {
                    '@type': 'Question',
                    name: 'Can we control the difficulty level of the paper?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: "Yes. The blueprint sets the easy, medium and hard split, and the Bloom's split, each totalling 100%.",
                    },
                },
                {
                    '@type': 'Question',
                    name: 'Can we get two versions of the paper?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: 'Yes. BigChalkBox generates Set A and Set B.',
                    },
                },
            ],
        },
    ],
}

export default function QPGenerationServerPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <QPGenerationPage />
        </>
    )
}
