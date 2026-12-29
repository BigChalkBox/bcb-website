import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
import AboutPage, { LAST_UPDATED_ISO } from '../../components/about/AboutPage'
import { aboutFaq, faqPageLd } from '../../data/productFaq'

// Text is word for word from hive/drafts/about-1229.md (fact-checked in hive/factchecks/about-pages-1229.md).
// No telephone in the schema until the founder confirms it; no city or region.
const DESCRIPTION = "BigChalkBox is an AI examination suite for Indian universities, built by BCBX Innovations Private Limited in India. Four parts; faculty keep the final say."
const TITLE = 'About BigChalkBox: BCBX Innovations Private Limited'

export const metadata = {
    title: { absolute: 'About BigChalkBox | BCBX Innovations Private Limited' },
    description: DESCRIPTION,
    openGraph: {
        images: OG_IMAGES,
        type: 'website',
        locale: 'en_IN',
        url: 'https://bigchalkbox.com/about',
        title: TITLE,
        description: DESCRIPTION,
        siteName: 'BigChalkBox',
    },
    twitter: {
        images: TWITTER_IMAGES,
        card: 'summary_large_image',
        title: TITLE,
        description: DESCRIPTION,
    },
    alternates: {
        canonical: 'https://bigchalkbox.com/about',
    },
    authors: [
        {
            name: 'BCBX Innovations Private Limited',
            url: 'https://bigchalkbox.com',
            email: 'admin@bigchalkbox.com',
        },
    ],
}

const organization = {
    '@type': 'Organization',
    '@id': 'https://bigchalkbox.com/#organization',
    name: 'BCBX Innovations Private Limited',
    legalName: 'BCBX Innovations Private Limited',
    alternateName: ['BigChalkBox', 'BCBX'],
    url: 'https://bigchalkbox.com',
    email: 'admin@bigchalkbox.com',
    contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'admin@bigchalkbox.com',
    },
    description:
        'BigChalkBox is an AI examination suite for Indian universities, built by BCBX Innovations Private Limited, an EdTech engineering company based in India. It has four parts: question bank, question paper generation, evaluation of handwritten answer sheets, and reports. Faculty keep the final say on every mark.',
    address: {
        '@type': 'PostalAddress',
        addressCountry: 'IN',
    },
    areaServed: {
        '@type': 'Country',
        name: 'India',
    },
    sameAs: [
        'https://www.linkedin.com/company/bcbx-innovations/',
        'https://www.youtube.com/@bigchalkbox_ai',
    ],
    makesOffer: {
        '@type': 'Offer',
        itemOffered: {
            '@type': 'SoftwareApplication',
            name: 'BigChalkBox Academic Suite',
            alternateName: [
                'Answer Sheet Evaluation',
                'Digital Academic Student Evaluation System',
                'Question Paper Moderation',
                'Question Paper Generation',
            ],
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web',
            description:
                "An exam suite for Indian universities: Question Bank, paper generation, evaluation of handwritten answer sheets and reports. Faculty keep the final say.",
        },
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        organization,
        {
            '@type': 'AboutPage',
            '@id': 'https://bigchalkbox.com/about#page',
            url: 'https://bigchalkbox.com/about',
            name: TITLE,
            description: DESCRIPTION,
            dateModified: LAST_UPDATED_ISO,
            mainEntity: { '@id': 'https://bigchalkbox.com/#organization' },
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
                    name: 'About',
                    item: 'https://bigchalkbox.com/about',
                },
            ],
        },
        faqPageLd(aboutFaq),
    ],
}

export default function About() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <AboutPage />
        </>
    )
}
