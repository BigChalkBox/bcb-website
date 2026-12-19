import DASESLanding from '../../../components/products/DASESLanding'
import ProductAnswer from '../../../components/products/ProductAnswer'
import { dasesFaq, faqPageLd } from '../../../data/productFaq'

export const metadata = {
    title: { absolute: "AI Handwritten Answer Sheet Evaluation | BigChalkBox" },
    description: "Handwritten answer sheets marked against the rubric, criterion by criterion, with marks and reasons on the scan. Faculty can change any mark.",
    alternates: {
        canonical: 'https://bigchalkbox.com/products/dases',
    },
    openGraph: {
        title: 'Answer Sheet Evaluation | Automated Handwritten Exam Evaluation — BigChalkBox',
        description: "Handwritten answer sheets marked against the rubric, criterion by criterion, with marks and reasons on the scan. Faculty can change any mark.",
        url: 'https://bigchalkbox.com/products/dases',
        type: 'website',
        images: [
            {
                url: '/logo/og-image.png',
                width: 1200,
                height: 630,
                alt: 'Answer Sheet Evaluation — AI Handwritten Exam Evaluation by BigChalkBox',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Answer Sheet Evaluation | AI Answer Sheet Evaluation for Indian Universities',
        description: "Handwritten answer sheets marked against the rubric, criterion by criterion, with marks and reasons on the scan. Faculty can change any mark.",
        images: ['/logo/og-image.png'],
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'SoftwareApplication',
            '@id': 'https://bigchalkbox.com/products/dases#software',
            name: 'Answer Sheet Evaluation (Digital Academic Student Evaluation System)',
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web Browser',
            url: 'https://bigchalkbox.com/products/dases',
            description: "Handwritten answer sheets marked against the rubric, criterion by criterion, with marks and reasons on the scan. Faculty can change any mark.",
            brand: {
                '@type': 'Brand',
                name: 'BigChalkBox',
            },
            publisher: {
                '@type': 'Organization',
                name: 'BCBX Innovations Private Limited',
                url: 'https://bigchalkbox.com',
            },
            featureList: [
                "Reads scanned handwritten sheets, one PDF per student, uploaded in a batch",
                "Matches each answer to its question",
                "Marks against the rubric, criterion by criterion",
                "Marks and reasons annotated on the scan",
                "Faculty can change any mark; the first AI mark stays on record",
                "OR-choice questions handled",
                "Eight reports, including the student report with the marked sheet",
                "Students see only their own results",
            ],
            offers: {
                '@type': 'Offer',
                priceCurrency: 'INR',
                description: 'Contact for institutional pricing.',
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
                    name: 'Products',
                    item: 'https://bigchalkbox.com/solutions',
                },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: 'Answer Sheet Evaluation',
                    item: 'https://bigchalkbox.com/products/dases',
                },
            ],
        },
        faqPageLd(dasesFaq),
    ],
}

export default function DasesPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <DASESLanding answer={<ProductAnswer faq={dasesFaq} />} />
        </>
    )
}
