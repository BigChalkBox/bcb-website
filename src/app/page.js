import LandingPage from '../components/landing/LandingPage'

export const metadata = {
    // ChatGPT business profile verification (homepage only)
    other: {
        'business-profile-verification': 'Z95KyUyu-dfT_uo61cwJcDcYIVpGlmYJ0X8WH-6eNXA',
    },
    title: { absolute: "BigChalkBox by BCBX: AI Exam Suite for Indian Universities" },
    description:
        "An exam suite for Indian universities: Question Bank, paper generation, evaluation of handwritten answer sheets and reports. Faculty keep the final say.",
    alternates: {
        canonical: 'https://bigchalkbox.com',
    },
    openGraph: {
        title: 'BigChalkBox | AI Examination Suite for Indian Universities',
        description:
            "An exam suite for Indian universities: Question Bank, paper generation, evaluation of handwritten answer sheets and reports. Faculty keep the final say.",
        url: 'https://bigchalkbox.com',
        type: 'website',
        images: [
            {
                url: '/logo/og-image.png',
                width: 1200,
                height: 630,
                alt: 'BigChalkBox — AI Academic Operations Suite for Indian Universities',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'BigChalkBox | AI Examination Suite for Indian Universities',
        description:
            "An exam suite for Indian universities: Question Bank, paper generation, evaluation of handwritten answer sheets and reports. Faculty keep the final say.",
        images: ['/logo/og-image.png'],
    },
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
            logo: {
                '@type': 'ImageObject',
                url: 'https://bigchalkbox.com/logo/logo.png',
                width: 600,
                height: 600,
            },
            description:
                'BCBX Innovations Private Limited (BCBX) builds BigChalkBox, an examination suite for Indian universities and colleges.',
            email: 'admin@bigchalkbox.com',
            telephone: '+917529836117',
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
        },
        {
            '@type': 'WebSite',
            '@id': 'https://bigchalkbox.com/#website',
            name: 'BigChalkBox',
            alternateName: ['BCBX', 'Big Chalk Box'],
            url: 'https://bigchalkbox.com',
            publisher: { '@id': 'https://bigchalkbox.com/#organization' },
            description: 'AI-powered academic examination suite for Indian universities and colleges.',
        },
        {
            '@type': 'SoftwareApplication',
            '@id': 'https://bigchalkbox.com/#software',
            name: 'BigChalkBox Academic Suite',
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web Browser',
            url: 'https://bigchalkbox.com',
            offers: {
                '@type': 'Offer',
                priceCurrency: 'INR',
                description: 'Contact for institutional pricing.',
            },
            featureList: [
                "Question Bank: Bloom's level and difficulty per question; duplicates caught; faculty review and approve each question",
                "Question paper generation: syllabus and blueprint (easy/medium/hard, Bloom's levels, share per unit); Set A and Set B; ten question formats",
                "Evaluation: scanned handwritten sheets marked against the rubric, criterion by criterion; faculty can change any mark",
                "Reports: eight reports, including the student report with the marked sheet, question-wise analysis and CO-PO mapping",
                "Audit log of every mark change, with the old and new total",
            ],
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'BigChalkBox',
                    item: 'https://bigchalkbox.com',
                },
            ],
        },
    ],
}

export default function Home() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <LandingPage />
        </>
    )
}
