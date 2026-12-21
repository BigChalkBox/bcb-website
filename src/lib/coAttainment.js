// CO-PO attainment arithmetic, same method as /blog/co-po-attainment-calculation
// and /downloads/co-attainment-template.xlsx. Pure functions, no I/O.

// bands = [level3, level2, level1] as fractions, e.g. [0.7, 0.6, 0.5]
export function levelFor(share, bands) {
    if (share === null || share === undefined || Number.isNaN(share)) return null
    if (share >= bands[0]) return 3
    if (share >= bands[1]) return 2
    if (share >= bands[2]) return 1
    return 0
}

// questions: [{ max, co }] ; students: [{ absent, marks: [number|null] }] ; target: fraction
// Returns per CO: { max, assessed, attained } (CO with no questions: max 0, nothing counted)
export function countsFromMarks(questions, students, coIds, target) {
    return coIds.map(co => {
        const idx = questions.map((q, i) => (q.co === co ? i : -1)).filter(i => i >= 0)
        const max = idx.reduce((s, i) => s + (Number(questions[i].max) || 0), 0)
        if (max === 0) return { max: 0, assessed: 0, attained: 0 }
        const cut = Math.round(target * max * 1e6) / 1e6
        let assessed = 0
        let attained = 0
        for (const st of students) {
            if (st.absent) continue
            const got = idx.reduce((s, i) => s + (Number(st.marks[i]) || 0), 0)
            assessed += 1
            if (got >= cut) attained += 1
        }
        return { max, assessed, attained }
    })
}

// rows: [{ assessed, attained, indirect }] ; directWeight: fraction (indirect = 1 - directWeight)
export function coResults(rows, bands, directWeight) {
    return rows.map(r => {
        const n = Number(r.assessed)
        const k = Number(r.attained)
        if (!n || n <= 0 || Number.isNaN(k) || k < 0 || k > n) {
            return { share: null, direct: null, blended: null }
        }
        const share = k / n
        const direct = levelFor(share, bands)
        let blended = null
        if (directWeight >= 1) blended = direct
        else if (r.indirect !== '' && r.indirect !== null && r.indirect !== undefined) {
            blended = directWeight * direct + (1 - directWeight) * Number(r.indirect)
        }
        return { share, direct, blended }
    })
}

// matrix[c][p] = 0..3 (0 or blank = not mapped) ; coValues[c] = blended CO attainment or null
// PO attainment = sum(weight x CO attainment) / sum(weight), over mapped COs that have a value
export function poResults(matrix, coValues, poCount) {
    const out = []
    for (let p = 0; p < poCount; p++) {
        let num = 0
        let den = 0
        coValues.forEach((v, c) => {
            const w = Number(matrix[c]?.[p]) || 0
            if (w > 0 && v !== null) {
                num += w * v
                den += w
            }
        })
        out.push(den > 0 ? num / den : null)
    }
    return out
}

// Parse marks pasted from a spreadsheet: one student per line, first cell an ID,
// then one cell per question. "AB" anywhere in the row marks the student absent.
export function parseMarks(text, questionCount) {
    return text
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => {
            const cells = line.split(/\t|,|;/).map(c => c.trim())
            const absent = cells.some(c => c.toUpperCase() === 'AB')
            const marks = []
            for (let i = 0; i < questionCount; i++) {
                const v = cells[i + 1]
                marks.push(v === undefined || v === '' ? null : Number(v))
            }
            return { id: cells[0], absent, marks, bad: marks.some(m => m !== null && Number.isNaN(m)) && !absent }
        })
}
