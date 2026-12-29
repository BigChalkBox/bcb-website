import Link from 'next/link'
import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
import SiteHeader from '../../../components/shared/SiteHeader'
import SiteFooter from '../../../components/shared/SiteFooter'
import Calculator from './Calculator'
import styles from './Calculator.module.css'
import PageDates from '../../../components/shared/PageDates'

// Last body edit per git history; bump UPDATED only when the visible body changes.
const PUBLISHED = '2026-12-21'
const UPDATED = '2026-12-21'

const PAGE_URL = 'https://bigchalkbox.com/tools/co-po-attainment-calculator'
const TITLE = 'CO-PO Attainment Calculator (Free, Online)'
const DESCRIPTION =
    'Free CO-PO attainment calculator: enter counts or marks per question, set your target and bands, blend direct and indirect results and get PO attainment.'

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
            name: 'CO-PO Attainment Calculator',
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
                { '@type': 'ListItem', position: 2, name: 'CO-PO Attainment Calculator', item: PAGE_URL },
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
                    <h1 className={styles.h1}>CO-PO Attainment Calculator</h1>
                    <PageDates published={PUBLISHED} updated={UPDATED} style={{ display: 'block', fontSize: '0.85rem', opacity: 0.75, margin: '0 0 1rem 0' }} />
                    <p className={styles.lead}>
                        This free calculator works out direct CO attainment, its 0 to 3 level, the blend with indirect (survey)
                        results and PO attainment from your CO-PO matrix. It uses the method in our{' '}
                        <Link href="/blog/co-po-attainment-calculation">CO-PO attainment guide</Link> and the{' '}
                        <Link href="/blog/co-attainment-calculation-excel">free Excel workbook</Link>, and gives the same results as
                        both on the guide&apos;s example. Nothing you type
                        leaves your browser.
                    </p>

                    <Calculator />

                    <section className={`${styles.card} ${styles.method}`} style={{ marginTop: '1.25rem' }} aria-labelledby="method-h">
                        <h2 id="method-h" className={styles.h2}>How does the calculator work?</h2>
                        <ol>
                            <li>A student attains a CO when their marks on the questions tagged to it are at or above the target share of that CO&apos;s maximum marks.</li>
                            <li>Direct attainment % = students at or above target ÷ students assessed × 100. Absent students are left out.</li>
                            <li>Direct level = 3, 2 or 1 when that percentage is at or above the level 3, 2 or 1 band, otherwise 0.</li>
                            <li>CO attainment = direct weight × direct level + (1 − direct weight) × indirect level.</li>
                            <li>PO attainment = Σ (strength × CO attainment) ÷ Σ strength, over the COs mapped to that PO.</li>
                        </ol>
                        <p>
                            The calculator opens with the illustrative example from the guide: 40 students, four COs, a 60% target,
                            bands of 70%, 60% and 50%, and an 80:20 blend. It should show PO1 = 2.93, PO2 = 2.40 and PO3 = 2.48.
                        </p>
                        <p>
                            This is a worked method with example values. This page does not state a format that any accreditation body requires. Check the
                            current documents of the body you report to, and record the targets and weights you adopt.
                        </p>
                        <p>
                            Related: <Link href="/blog/direct-and-indirect-attainment">direct and indirect attainment explained</Link>{' '}
                            and <Link href="/blog/co-po-mapping-examples">CO-PO mapping examples</Link>.
                        </p>
                    </section>
                </div>
            </main>
            <SiteFooter />
        </>
    )
}
