// Always-visible answer block + FAQ for product pages, so the text the FAQPage schema describes is in the HTML.
export default function ProductAnswer({ faq }) {
    return (
        <section style={{ background: 'var(--color-cream)', padding: '4rem 1.5rem' }}>
            <div style={{ maxWidth: '760px', margin: '0 auto' }}>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1rem' }}>{faq.question}</h2>
                <p style={{ fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>{faq.answer}</p>
                <dl>
                    {faq.items.map(f => (
                        <div key={f.question} style={{ marginBottom: '1.25rem' }}>
                            <dt style={{ fontWeight: 600, marginBottom: '0.35rem' }}>{f.question}</dt>
                            <dd style={{ margin: 0, lineHeight: 1.65 }}>{f.answer}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
