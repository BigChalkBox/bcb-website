// Buyer questions as headings, each answered directly underneath.
export default function QuickAnswers({ items }) {
    return (
        <section style={{ maxWidth: '820px', margin: '0 auto', padding: '3.5rem 1.5rem', textAlign: 'left' }}>
            {items.map(([q, a]) => (
                <div key={q} style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.3, marginBottom: '0.75rem' }}>{q}</h2>
                    <p style={{ fontSize: '1.05rem', lineHeight: 1.75, margin: 0 }}>{a}</p>
                </div>
            ))}
        </section>
    )
}
