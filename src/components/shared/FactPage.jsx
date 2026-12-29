// Plain, server-rendered building blocks for fact-checked text pages (/about, /products/reports).
// Text passed in is fact-checked word for word; the FAQPage JSON-LD is built from the same items.
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'

const link = { color: 'var(--color-gold)', fontWeight: 600 }
export const linkStyle = link

export function FactPage({ title, lead, children }) {
    return (
        <div style={{ background: 'var(--color-cream)', color: 'var(--color-ink)', fontFamily: 'var(--font-sans)', overflowX: 'hidden' }}>
            <SiteHeader />
            <main style={{ maxWidth: '820px', margin: '0 auto', padding: '9rem 1.5rem 6rem' }}>
                <h1 style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.5rem' }}>{title}</h1>
                <p style={{ fontSize: '1.2rem', lineHeight: 1.7, color: 'var(--color-ink-soft)', fontWeight: 500, borderLeft: '3px solid var(--color-gold)', paddingLeft: '1.25rem', marginBottom: '3rem' }}>{lead}</p>
                {children}
            </main>
            <SiteFooter />
        </div>
    )
}

export function Section({ title, children }) {
    return (
        <section style={{ marginBottom: '2.75rem' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1rem' }}>{title}</h2>
            <div style={{ fontSize: '1.05rem', lineHeight: 1.75 }}>{children}</div>
        </section>
    )
}

export function FactTable({ head, rows }) {
    const cell = { padding: '0.7rem 0.9rem', borderBottom: '1px solid var(--color-border)', textAlign: 'left', verticalAlign: 'top' }
    return (
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '1rem' }}>
                <thead><tr>{head.map(h => <th key={h} style={{ ...cell, fontWeight: 700, borderBottom: '2px solid var(--color-ink)' }}>{h}</th>)}</tr></thead>
                <tbody>{rows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ ...cell, fontWeight: i === 0 ? 600 : 400 }}>{c}</td>)}</tr>)}</tbody>
            </table>
        </div>
    )
}

export function FaqList({ items }) {
    return (
        <dl>
            {items.map(f => (
                <div key={f.question} style={{ marginBottom: '1.25rem' }}>
                    <dt style={{ fontWeight: 600, marginBottom: '0.35rem' }}>{f.question}</dt>
                    <dd style={{ margin: 0, lineHeight: 1.65 }}>{f.answer}</dd>
                </div>
            ))}
        </dl>
    )
}
