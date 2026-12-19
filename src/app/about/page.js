import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
import AboutPage from '../../components/about/AboutPage'

export const metadata = {
    title: 'About BCBX Innovations Private Limited',
    description:
        "Learn about BCBX Innovations Private Limited, the company behind BigChalkBox, an examination suite for Indian universities and colleges.",
    openGraph: {
        images: OG_IMAGES,
        type: 'website',
        locale: 'en_IN',
        url: 'https://bigchalkbox.com/about',
        title: 'About | BCBX Innovations Private Limited',
        description:
            'An EdTech engineering company building deep-tech solutions for educators across India. Makers of BigChalkBox.',
        siteName: 'BigChalkBox',
    },
    twitter: {
        images: TWITTER_IMAGES,
        card: 'summary_large_image',
        title: 'About | BCBX Innovations Private Limited',
        description:
            "Makers of BigChalkBox, an examination suite for Indian universities and colleges.",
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
    summary:
        'BCBX Innovations Private Limited is an EdTech engineering company building deep-tech solutions to automate the most grueling parts of an educator\'s job.',
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Organization',
            '@id': 'https://bigchalkbox.com/#organization',
            name: 'BCBX Innovations Private Limited',
            alternateName: ['BigChalkBox', 'BCBX'],
            url: 'https://bigchalkbox.com',
            email: 'admin@bigchalkbox.com',
            telephone: '+917529836117',
            description:
                'BCBX Innovations Private Limited is an EdTech engineering company building deep-tech solutions to automate the most grueling parts of an educator\'s job. Based in India, our flagship product is BigChalkBox — an AI examination suite for Indian universities.',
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
