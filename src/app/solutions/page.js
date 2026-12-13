import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
import SolutionsPage from '../../components/solutions/SolutionsPage'

export const metadata = {
    title: { absolute: "Exam Automation: Question Bank to Results | BigChalkBox" },
    description:
        "Four parts, one suite: Question Bank, Paper Generation, Evaluation and Reports. Faculty keep the final say on every mark.",
    alternates: {
        canonical: 'https://bigchalkbox.com/solutions',
    },
    openGraph: {
        images: OG_IMAGES,
        title: "Exam Automation: Question Bank to Results | BigChalkBox",
        description: "Four parts, one suite: Question Bank, Paper Generation, Evaluation and Reports. Faculty keep the final say on every mark.",
        url: 'https://bigchalkbox.com/solutions',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        images: TWITTER_IMAGES,
        title: "Exam Automation: Question Bank to Results | BigChalkBox",
        description: "Four parts, one suite: Question Bank, Paper Generation, Evaluation and Reports. Faculty keep the final say on every mark.",
    },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'ItemList',
            name: 'Answer Sheet Evaluation AI Exam Solutions',
            description:
                "An exam suite for Indian universities: Question Bank, paper generation, evaluation of handwritten answer sheets and reports. Faculty keep the final say.",
            url: 'https://bigchalkbox.com/solutions',
            numberOfItems: 5,
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: "Question Bank",
                    description:
                        "Bloom's level and difficulty per question; duplicates caught; faculty review and approve each question",
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: "Question Paper Generation",
                    description:
                        "Syllabus and blueprint (easy/medium/hard, Bloom's levels, share per unit); Set A and Set B; ten question formats",
                },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: "Evaluation",
                    description:
                        "Scanned handwritten sheets marked against the rubric, criterion by criterion; faculty can change any mark",
                },
                {
                    '@type': 'ListItem',
                    position: 4,
                    name: "Reports",
                    description:
                        "Eight reports, including the student report with the marked sheet, question-wise analysis and CO-PO mapping",
                },
                {
                    '@type': 'ListItem',
                    position: 5,
                    name: "Audit Log",
                    description:
                        "Audit log of every mark change, with the old and new total",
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
                    name: 'Solutions',
                    item: 'https://bigchalkbox.com/solutions',
                },
            ],
        },
    ],
}

export default function Solutions() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <SolutionsPage />
        </>
    )
}
