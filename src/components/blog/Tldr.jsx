// Optional labelled TL;DR box for articles. Renders only when the article has a `tldr` (fact-checked HTML).
export default function Tldr({ html }) {
    if (!html) return null
    return (
        <aside aria-label="TL;DR" style={{ border: '1px solid var(--color-border)', borderLeft: '4px solid var(--color-gold)', borderRadius: '0.75rem', padding: '1.25rem 1.5rem', margin: '0 0 2rem 0' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>TL;DR</div>
            <div className="blog-html-content" style={{ fontSize: '1.05rem', lineHeight: 1.6, fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: html }} />
        </aside>
    )
}
