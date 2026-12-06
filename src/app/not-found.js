import Link from 'next/link'
import SiteHeader from '../components/shared/SiteHeader'
import SiteFooter from '../components/shared/SiteFooter'

export const metadata = {
    title: 'Page not found',
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
    alternates: { canonical: null, languages: null, types: null },
}

export default function NotFound() {
    return (
        <>
            <SiteHeader />
            <main style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '120px 16px 64px', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Page not found</h1>
                <p style={{ marginBottom: '1.5rem' }}>The page you are looking for does not exist or has moved.</p>
                <Link href="/">Go to the BigChalkBox homepage</Link>
            </main>
            <SiteFooter />
        </>
    )
}
