import Link from 'next/link'
import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
import { FactPage, Section, FactTable, FaqList, linkStyle } from '../../../components/shared/FactPage'
import { reportsFaq, faqPageLd } from '../../../data/productFaq'

// Text is word for word from hive/drafts/products-reports-1229.md, with the fact-checker's title and H1
// (hive/factchecks/about-pages-1229.md row 11). No images until labelled sample screenshots are supplied.
const TITLE = 'CO-PO Reports and Attainment Figures for Exams'
const DESCRIPTION = "BigChalkBox has eight reports, including CO and CO-PO mapping built from the outcomes and matrix you supply. See what each report is and what to provide."
const URL = 'https://bigchalkbox.com/products/reports'

export const metadata = {
    title: { absolute: "CO-PO Reports for Exams: BigChalkBox's Eight Reports" },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: TWITTER_IMAGES },
}

const REPORTS = [
    ['Student report', 'The student\'s report with the marked sheet'],
    ['Question-wise analysis', 'Analysis of results question by question'],
    ['Class performance', 'Performance of the class'],
    ['CO mapping', 'Course outcome mapping'],
    ['CO-PO mapping', 'CO-PO mapping, with the CO-PO correlation matrix and attainment-style figures'],
    ['Detailed paper-wise report', 'Paper-wise detail'],
    ['Marks sheet', 'Marks for the cohort'],
    ['Evaluation status', 'Where each evaluation stands'],
]

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'SoftwareApplication',
            '@id': `${URL}#software`,
            name: 'BigChalkBox Reports',
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web Browser',
            url: URL,
            description: DESCRIPTION,
            brand: { '@type': 'Brand', name: 'BigChalkBox' },
            publisher: { '@type': 'Organization', name: 'BCBX Innovations Private Limited', url: 'https://bigchalkbox.com' },
            featureList: REPORTS.map(r => r[0]),
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://bigchalkbox.com' },
                { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://bigchalkbox.com/solutions' },
                { '@type': 'ListItem', position: 3, name: 'Reports', item: URL },
            ],
        },
        faqPageLd(reportsFaq),
    ],
}

export default function ReportsPage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <FactPage
                title="CO-PO Reports and Attainment Figures"
                lead="BigChalkBox has eight reports, including CO mapping and CO-PO mapping with a CO-PO correlation matrix and attainment-style figures. The mapping is built from the outcomes and CO-PO matrix your institution supplies."
            >
                <Section title="Which CO-PO attainment software can colleges use?">
                    <p>BigChalkBox has CO and CO-PO mapping reports with a correlation matrix and attainment-style figures. They are built from the outcomes and CO-PO matrix your institution supplies.</p>
                </Section>
                <Section title="What reports does BigChalkBox produce?">
                    <FactTable head={['Report', 'What it is']} rows={REPORTS} />
                </Section>
                <Section title="How does the CO-PO report work?">
                    <p>You supply your course outcomes and your CO-PO matrix. BigChalkBox builds the CO and CO-PO mapping from them and shows the CO-PO correlation matrix and attainment-style figures. This page does not describe how the figures are computed; for the method, see the <Link href="/blog/co-po-attainment-calculation" style={linkStyle}>CO-PO attainment calculation guide</Link>.</p>
                </Section>
                <Section title="What do I need to supply?">
                    <p>Your course outcomes and the CO-PO matrix. To see what a matrix looks like, read the <Link href="/blog/co-po-mapping-examples" style={linkStyle}>CO-PO mapping examples</Link>.</p>
                </Section>
                <Section title="Can I do CO-PO attainment without the software?">
                    <p>Yes. Use the free <Link href="/tools/co-po-attainment-calculator" style={linkStyle}>CO-PO attainment calculator</Link> or the <Link href="/blog/co-attainment-calculation-excel" style={linkStyle}>Excel workbook</Link>, and read <Link href="/blog/what-is-co-po-attainment" style={linkStyle}>what CO-PO attainment is</Link> and <Link href="/blog/direct-and-indirect-attainment" style={linkStyle}>direct and indirect attainment</Link>.</p>
                </Section>
                <Section title="Who can see the results?">
                    <p>Roles (COE, HOD, Faculty) carry set permissions, and students see only their own results. Faculty keep the final say on every mark.</p>
                </Section>
                <Section title="FAQ">
                    <FaqList items={reportsFaq.items} />
                </Section>
                <p style={{ fontSize: '1.05rem', lineHeight: 1.75 }}>Next: <Link href="/#book-demo" style={linkStyle}>book a demo</Link> to see the reports on your own papers, or read about <Link href="/products/dases" style={linkStyle}>BigChalkBox&apos;s evaluation</Link>.</p>
            </FactPage>
        </>
    )
}
