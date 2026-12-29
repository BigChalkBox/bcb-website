// Visible publish / updated dates. "Updated" shows only when it differs from the publish date.
// updated = dateModified, which is bumped only when the body changes (not for title/description edits).
const fmt = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function PageDates({ published, updated, style, className }) {
    if (!published) return null
    const showUpdated = updated && updated !== published
    return (
        <span className={className} style={style}>
            Published <time dateTime={published}>{fmt(published)}</time>
            {showUpdated && <> · Updated <time dateTime={updated}>{fmt(updated)}</time></>}
        </span>
    )
}
