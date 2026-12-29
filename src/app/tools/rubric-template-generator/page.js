import Link from 'next/link'
import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
import SiteHeader from '../../../components/shared/SiteHeader'
import SiteFooter from '../../../components/shared/SiteFooter'
import RubricGenerator from './RubricGenerator'
import styles from '../co-po-attainment-calculator/Calculator.module.css'
import PageDates from '../../../components/shared/PageDates'

// Last body edit per git history; bump UPDATED only when the visible body changes.
const PUBLISHED = '2026-12-21'
const UPDATED = '2026-12-21'

const PAGE_URL = 'https://bigchalkbox.com/tools/rubric-template-generator'
const TITLE = 'Rubric Template Generator (Free, Printable)'
const DESCRIPTION =
    'Free rubric template generator: list each criterion, say what earns its marks, check they add up to the question total, then print or copy it.'

export const metadata = {
    title: TITLE, // the layout template adds ' | BigChalkBox'
    description: DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: { images: OG_IMAGES, title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: 'website' },
    twitter: { card: 'summary_large_image', images: TWITTER_IMAGES, title: TITLE, description: DESCRIPTION },
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebApplication',
            datePublished: PUBLISHED,
            dateModified: UPDATED,
            '@id': `${PAGE_URL}#app`,
            name: 'Rubric Template Generator',
            url: PAGE_URL,
            description: DESCRIPTION,
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Any (runs in a web browser)',
            browserRequirements: 'Requires JavaScript',
            isAccessibleForFree: true,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
            inLanguage: 'en-IN',
            publisher: { '@id': 'https://bigchalkbox.com/#organization' },
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://bigchalkbox.com' },
                { '@type': 'ListItem', position: 2, name: 'Rubric Template Generator', item: PAGE_URL },
            ],
        },
    ],
}

export default function Page() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <SiteHeader />
            <main className={styles.page}>
                <div className={styles.wrap}>
                    <h1 className={styles.h1}>Rubric Template Generator</h1>
                    <PageDates published={PUBLISHED} updated={UPDATED} style={{ display: 'block', fontSize: '0.85rem', opacity: 0.75, margin: '0 0 1rem 0' }} />
                    <p className={styles.lead}>
                        This free generator builds a marking rubric for one question: each criterion, what earns its marks, what a
                        partly correct answer earns and the marks. It checks that the criteria add up to the question total. Print
                        it, or copy it into Word or a spreadsheet. Nothing you type leaves your browser.
                    </p>

                    <RubricGenerator />

                    <section className={`${styles.card} ${styles.method}`} style={{ marginTop: '1.25rem' }} aria-labelledby="method-h">
                        <h2 id="method-h" className={styles.h2}>How does the generator work?</h2>
                        <ol>
                            <li>Each row is one criterion: one observable thing, with its own marks.</li>
                            <li>Total = the sum of the criteria marks. The page shows any difference from the question total.</li>
                            <li>A criterion is flagged if it has no name, no marks above 0 or no description of what earns the marks.</li>
                            <li>A criterion name that contains &quot;and&quot; is flagged as a reminder to check it is one thing, not two.</li>
                            <li>Print shows only the rubric table, with a blank &quot;Marks awarded&quot; column for the marker.</li>
                        </ol>
                        <p>
                            The generator opens with the illustrative 6-mark example from{' '}
                            <Link href="/blog/what-are-rubric-criteria">what rubric criteria are</Link>: Concept 3, Reason 2 and
                            Clarity 1 mark.
                        </p>
                        <p>This page does not state a rubric format that any exam body requires. Use the format your institution follows.</p>
                        <p>
                            Related: <Link href="/blog/what-is-a-rubric-in-ai">what a rubric in AI is</Link> and{' '}
                            <Link href="/blog/how-to-create-accurate-answer-key-university-exams">how to create an accurate answer key</Link>.
                        </p>
                    </section>
                </div>
            </main>
            <SiteFooter />
        </>
    )
}
