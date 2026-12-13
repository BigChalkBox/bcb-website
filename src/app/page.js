import LandingPage from '../components/landing/LandingPage'

export const metadata = {
    title: { absolute: "BigChalkBox AI Examination Suite for Indian Universities" },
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
            alternateName: 'BigChalkBox',
            url: 'https://bigchalkbox.com',
            logo: {
                '@type': 'ImageObject',
                url: 'https://bigchalkbox.com/logo/logo.png',
                width: 600,
                height: 600,
            },
            description:
                'BCBX Innovations Private Limited builds BigChalkBox, an examination suite for Indian universities and colleges.',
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
            '@type': 'FAQPage',
            mainEntity: [
                {
                    '@type': 'Question',
                    name: 'What is AI-powered answer sheet evaluation?',
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: "BigChalkBox reads scanned handwritten answer sheets, matches each answer to its question and marks it against the rubric, criterion by criterion. Marks and reasons are annotated on the scan, and faculty can change any mark.",
                    },
                },
                {
                    '@type': 'Question',
                    name: "How does BigChalkBox help build a balanced paper?",
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: "Paper generation works from a blueprint with an easy, medium and hard split, Bloom's levels and a share per unit, each totalling 100%, and shows a per-question table.",
                    },
                },
                {
                    '@type': 'Question',
                    name: "Does BigChalkBox support outcome-based reporting?",
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: "Yes. Its reports include CO and CO-PO mapping built from the outcomes and matrix your institution supplies. Roles (COE, HOD, Faculty) control access, and students see only their own results.",
                    },
                },
                {
                    '@type': 'Question',
                    name: "Which types of institutions can use BigChalkBox?",
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: "BigChalkBox is built for universities and colleges that set descriptive, handwritten exams, including OR-choice questions.",
                    },
                },
                {
                    '@type': 'Question',
                    name: "How much does it cost to implement AI examination software?",
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: "Pricing depends on the modules and the scale. See the pricing page, or contact admin@bigchalkbox.com for an institutional quote.",
                    },
                },
                {
                    '@type': 'Question',
                    name: "Can BigChalkBox integrate with existing University ERP systems?",
                    acceptedAnswer: {
                        '@type': 'Answer',
                        text: "Ask BigChalkBox how marks and reports move into your existing systems.",
                    },
                },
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
