// Rubric template checks, same rules as /blog/what-are-rubric-criteria. Pure functions, no I/O.

const num = v => (v === '' || v === null || v === undefined ? NaN : Number(v))

// criteria: [{ name, earns, partial, marks }] ; total: question marks
export function checkRubric(criteria, total) {
    const rows = criteria.map(c => {
        const m = num(c.marks)
        const issues = []
        if (!String(c.name || '').trim()) issues.push('Name the criterion.')
        if (Number.isNaN(m) || m <= 0) issues.push('Give it marks above 0.')
        if (!String(c.earns || '').trim()) issues.push('Describe what earns the marks.')
        if (/\sand\s/i.test(` ${c.name || ''} `)) issues.push('The name contains "and": check it is one thing, not two.')
        return { marks: Number.isNaN(m) ? 0 : m, issues }
    })
    const sum = Math.round(rows.reduce((s, r) => s + r.marks, 0) * 100) / 100
    const t = num(total)
    const diff = Number.isNaN(t) ? null : Math.round((sum - t) * 100) / 100
    return { rows, sum, diff, ok: diff === 0 && rows.every(r => r.issues.length === 0) }
}

// Tab-separated text for pasting into Word or a spreadsheet
export function rubricToTsv(question, total, criteria) {
    const clean = s => String(s ?? '').replace(/[\t\r\n]+/g, ' ').trim()
    const lines = []
    if (clean(question)) lines.push(`Question\t${clean(question)}`)
    lines.push(['Criterion', 'What earns the marks', 'Partly correct earns', 'Marks', 'Marks awarded'].join('\t'))
    for (const c of criteria) lines.push([clean(c.name), clean(c.earns), clean(c.partial), clean(c.marks), ''].join('\t'))
    const sum = Math.round(criteria.reduce((s, c) => s + (Number(c.marks) || 0), 0) * 100) / 100
    lines.push(['Total', '', '', String(sum), ''].join('\t'))
    return lines.join('\n')
}
