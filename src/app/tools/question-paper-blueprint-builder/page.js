import Link from 'next/link'
import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/seo'
import SiteHeader from '../../../components/shared/SiteHeader'
import SiteFooter from '../../../components/shared/SiteFooter'
import BlueprintBuilder from './BlueprintBuilder'
import styles from '../co-po-attainment-calculator/Calculator.module.css'
import PageDates from '../../../components/shared/PageDates'

// Last body edit per git history; bump UPDATED only when the visible body changes.
const PUBLISHED = '2026-12-21'
const UPDATED = '2026-12-21'

const PAGE_URL = 'https://bigchalkbox.com/tools/question-paper-blueprint-builder'
const TITLE = 'Question Paper Blueprint Builder (Free, Printable)'
const DESCRIPTION =
    'Free question paper blueprint builder: set difficulty, Bloom\'s level and unit splits, turn shares into marks and check a finished paper against them.'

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
            name: 'Question Paper Blueprint Builder',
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
                { '@type': 'ListItem', position: 2, name: 'Question Paper Blueprint Builder', item: PAGE_URL },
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
                    <h1 className={styles.h1}>Question Paper Blueprint Builder</h1>
                    <PageDates published={PUBLISHED} updated={UPDATED} style={{ display: 'block', fontSize: '0.85rem', opacity: 0.75, margin: '0 0 1rem 0' }} />
                    <p className={styles.lead}>
                        This free builder sets the three splits of a question paper blueprint: difficulty, Bloom&apos;s level and unit.
                        It checks that each split totals 100% and turns each share into marks. Tag the questions of a finished paper
                        and it shows where the paper differs from the blueprint. Nothing you type leaves your browser.
                    </p>

                    <BlueprintBuilder />

                    <section className={`${styles.card} ${styles.method}`} style={{ marginTop: '1.25rem' }} aria-labelledby="method-h">
                        <h2 id="method-h" className={styles.h2}>How does the builder work?</h2>
                        <ol>
                            <li>Each split (difficulty, Bloom&apos;s level, unit) must total 100%; the page flags any split that does not.</li>
                            <li>Blueprint marks = share × total marks ÷ 100.</li>
                            <li>Paper marks = the sum of the marks of the questions tagged to each difficulty, level or unit.</li>
                            <li>Difference = paper marks − blueprint marks; anything other than 0 is flagged.</li>
                            <li>The question marks must add up to the paper&apos;s total marks.</li>
                        </ol>
                        <p>
                            The builder opens with the illustrative 100-mark Database Systems example from the{' '}
                            <Link href="/blog/question-paper-blueprint-template">question paper blueprint template</Link>: 40/40/20
                            difficulty, 20/20/45/15% across Bloom&apos;s levels 1 to 4, and 20/20/25/20/15% across five units. Every
                            total matches the blueprint.
                        </p>
                        <p>This page does not recommend a split, and does not state a blueprint format that any exam body requires.</p>
                        <p>
                            Related: <Link href="/blog/how-to-map-exam-questions-to-blooms-taxonomy">how to map exam questions to Bloom&apos;s Taxonomy</Link>{' '}
                            and the <Link href="/blog/question-paper-moderation-checklist">question paper moderation checklist</Link>.
                        </p>
                    </section>
                </div>
            </main>
            <SiteFooter />
        </>
    )
}
