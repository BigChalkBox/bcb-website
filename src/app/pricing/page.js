import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
import PricingPage from '../../components/pricing/PricingPage'

export const metadata = {
    title: { absolute: 'Pricing | BigChalkBox Assessment Suite' },
    description:
        'Transparent pricing for Question Paper Generation, Moderation, and AI Evaluation. Start generating papers at ₹400 + GST.',
    alternates: {
        canonical: 'https://bigchalkbox.com/pricing',
    },
    openGraph: {
        images: OG_IMAGES,
        title: 'BigChalkBox Pricing | AI Evaluation Packages for Every Institution',
        description:
            'Modular pricing for question paper generation, moderation, and automated evaluation.',
        url: 'https://bigchalkbox.com/pricing',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        images: TWITTER_IMAGES,
        title: 'BigChalkBox Pricing | AI Assessment Suite',
        description:
            'Transparent pricing for question paper generation, moderation, and AI evaluation.',
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Product',
            name: 'BigChalkBox AI Assessment Suite',
            description:
                'AI-powered handwritten exam evaluation platform and question paper generation suite for Indian universities.',
            brand: {
                '@type': 'Brand',
                name: 'BigChalkBox',
                manufacturer: 'BCBX Innovations Private Limited',
            },
            url: 'https://bigchalkbox.com/pricing',
            offers: [
                {
                    '@type': 'Offer',
                    name: 'Question Paper Moderation',
                    description:
                        'Question paper moderation.',
                    priceCurrency: 'INR',
                    price: '400',
                    availability: 'https://schema.org/InStock',
                    url: 'https://bigchalkbox.com/pricing',
                },
                {
                    '@type': 'Offer',
                    name: 'Question Paper Generation',
                    description:
                        'Create question papers from a syllabus and a blueprint.',
                    priceCurrency: 'INR',
                    price: '400',
                    availability: 'https://schema.org/InStock',
                    url: 'https://bigchalkbox.com/pricing',
                },
                {
                    '@type': 'Offer',
                    name: 'Evaluation Module',
                    description:
                        'Evaluation of scanned handwritten answer sheets against the rubric. Price on request.',
                    priceCurrency: 'INR',
                    availability: 'https://schema.org/InStock',
                    url: 'https://bigchalkbox.com/pricing',
                },
            ],
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://bigchalkbox.com',
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Pricing',
                    item: 'https://bigchalkbox.com/pricing',
                },
            ],
        },
    ],
}

export default function Pricing() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <PricingPage />
        </>
    )
}
