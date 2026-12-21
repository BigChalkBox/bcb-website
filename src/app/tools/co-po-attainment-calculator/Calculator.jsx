'use client'

import { useMemo, useState } from 'react'
import { coResults, countsFromMarks, parseMarks, poResults } from '@/lib/coAttainment'
import styles from './Calculator.module.css'

// Sample values = the illustrative worked example in /blog/co-po-attainment-calculation
const SAMPLE_COUNTS = [
    { assessed: 40, attained: 34, indirect: 3 },
    { assessed: 40, attained: 30, indirect: 2 },
    { assessed: 40, attained: 22, indirect: 2 },
    { assessed: 40, attained: 28, indirect: 3 },
]
const SAMPLE_MATRIX = [
    [3, 2, 0],
    [2, 0, 3],
    [0, 1, 2],
    [1, 0, 3],
]
const SAMPLE_QUESTIONS = [
    { max: 5, co: 1 },
    { max: 5, co: 1 },
    { max: 10, co: 2 },
    { max: 10, co: 2 },
    { max: 10, co: 3 },
    { max: 10, co: 4 },
]
const SAMPLE_MARKS = '001\t4\t3\t7\t6\t5\t8'
const MAX_CO = 8
const MAX_PO = 12
const MAX_PSO = 4
const MAX_Q = 30

const fmt = (v, d = 2) => (v === null || v === undefined ? '–' : v.toFixed(d))
const pct = v => (v === null ? '–' : `${(v * 100).toFixed(1).replace(/\.0$/, '')}%`)
const clampInt = (v, lo, hi) => Math.min(hi, Math.max(lo, parseInt(v, 10) || lo))

function resize(arr, n, make) {
    const out = arr.slice(0, n)
    while (out.length < n) out.push(make(out.length))
    return out
}

export default function Calculator() {
    const [coCount, setCoCount] = useState(4)
    const [poCount, setPoCount] = useState(3)
    const [psoCount, setPsoCount] = useState(0)
    const [target, setTarget] = useState(60)
    const [bands, setBands] = useState([70, 60, 50])
    const [directPct, setDirectPct] = useState(80)
    const [mode, setMode] = useState('counts')
    const [counts, setCounts] = useState(SAMPLE_COUNTS)
    const [indirect, setIndirect] = useState(SAMPLE_COUNTS.map(r => r.indirect))
    const [questions, setQuestions] = useState(SAMPLE_QUESTIONS)
    const [marksText, setMarksText] = useState(SAMPLE_MARKS)
    const [matrix, setMatrix] = useState(SAMPLE_MATRIX)

    const outcomeCols = poCount + psoCount
    const coLabels = Array.from({ length: coCount }, (_, i) => `CO${i + 1}`)
    const poLabels = [
        ...Array.from({ length: poCount }, (_, i) => `PO${i + 1}`),
        ...Array.from({ length: psoCount }, (_, i) => `PSO${i + 1}`),
    ]

    const bandsOk = bands[0] > bands[1] && bands[1] > bands[2]
    const fracBands = bands.map(b => b / 100)
    const wd = directPct / 100

    const students = useMemo(() => parseMarks(marksText, questions.length), [marksText, questions.length])
    const badRows = students.filter(s => s.bad).map(s => s.id)

    const rows = useMemo(() => {
        const ind = resize(indirect, coCount, () => '')
        if (mode === 'marks') {
            const qs = questions.map(q => ({ max: q.max, co: `CO${q.co}` }))
            const c = countsFromMarks(qs, students.filter(s => !s.bad), coLabels, target / 100)
            return c.map((r, i) => ({ ...r, indirect: ind[i] }))
        }
        return resize(counts, coCount, () => ({ assessed: '', attained: '' })).map((r, i) => ({ ...r, indirect: ind[i] }))
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [mode, counts, indirect, coCount, questions, students, target])

    const co = coResults(rows, fracBands, wd)
    const po = poResults(resize(matrix, coCount, () => []), co.map(r => r.blended), outcomeCols)

    const setCount = (i, key, v) =>
        setCounts(prev => {
            const next = resize(prev, coCount, () => ({ assessed: '', attained: '' }))
            next[i] = { ...next[i], [key]: v }
            return next
        })
    const setInd = (i, v) =>
        setIndirect(prev => {
            const next = resize(prev, coCount, () => '')
            next[i] = v === '' ? '' : Math.min(3, Math.max(0, Number(v)))
            return next
        })
    const setCell = (c, p, v) =>
        setMatrix(prev => {
            const next = resize(prev, coCount, () => []).map(r => r.slice())
            next[c][p] = Number(v)
            return next
        })
    const setQ = (i, key, v) =>
        setQuestions(prev => prev.map((q, j) => (j === i ? { ...q, [key]: Number(v) } : q)))
    const setQCount = n => setQuestions(prev => resize(prev, clampInt(n, 1, MAX_Q), () => ({ max: 10, co: 1 })))
    const clearAll = () => {
        setCounts([])
        setIndirect([])
        setMatrix([])
        setMarksText('')
    }

    return (
        <div className={styles.calc}>
            <section className={styles.card} aria-labelledby="setup-h">
                <h2 id="setup-h" className={styles.h2}>1. Set your rules</h2>
                <p className={styles.note}>These are example values. Use the target, bands and weights your institution has adopted.</p>
                <div className={styles.grid}>
                    <label className={styles.field}>
                        Course outcomes (COs)
                        <input type="number" min="1" max={MAX_CO} value={coCount} onChange={e => setCoCount(clampInt(e.target.value, 1, MAX_CO))} />
                    </label>
                    <label className={styles.field}>
                        Programme outcomes (POs)
                        <input type="number" min="1" max={MAX_PO} value={poCount} onChange={e => setPoCount(clampInt(e.target.value, 1, MAX_PO))} />
                    </label>
                    <label className={styles.field}>
                        Programme-specific outcomes (PSOs)
                        <input type="number" min="0" max={MAX_PSO} value={psoCount} onChange={e => setPsoCount(clampInt(e.target.value, 0, MAX_PSO))} />
                    </label>
                    <label className={styles.field}>
                        Target score per CO (% of the CO&apos;s marks)
                        <input type="number" min="1" max="100" value={target} onChange={e => setTarget(clampInt(e.target.value, 1, 100))} />
                    </label>
                    {['Level 3 from (% of students)', 'Level 2 from', 'Level 1 from'].map((label, i) => (
                        <label key={label} className={styles.field}>
                            {label}
                            <input
                                type="number"
                                min="0"
                                max="100"
                                value={bands[i]}
                                onChange={e => setBands(prev => prev.map((b, j) => (j === i ? clampInt(e.target.value, 0, 100) : b)))}
                            />
                        </label>
                    ))}
                    <label className={styles.field}>
                        Direct weight (%); indirect gets the rest
                        <input type="number" min="0" max="100" value={directPct} onChange={e => setDirectPct(clampInt(e.target.value, 0, 100))} />
                    </label>
                </div>
                {!bandsOk && <p className={styles.warn}>Level 3 must start above level 2, and level 2 above level 1.</p>}
            </section>

            <section className={styles.card} aria-labelledby="direct-h">
                <h2 id="direct-h" className={styles.h2}>2. Enter direct results</h2>
                <div className={styles.tabs} role="tablist">
                    <button type="button" role="tab" aria-selected={mode === 'counts'} className={mode === 'counts' ? styles.tabOn : styles.tab} onClick={() => setMode('counts')}>
                        I have counts per CO
                    </button>
                    <button type="button" role="tab" aria-selected={mode === 'marks'} className={mode === 'marks' ? styles.tabOn : styles.tab} onClick={() => setMode('marks')}>
                        Paste marks per question
                    </button>
                </div>

                {mode === 'counts' ? (
                    <div className={styles.scroll}>
                        <table className={styles.table}>
                            <thead>
                                <tr><th>CO</th><th>Students assessed</th><th>Students at or above target</th></tr>
                            </thead>
                            <tbody>
                                {coLabels.map((label, i) => {
                                    const r = counts[i] || { assessed: '', attained: '' }
                                    return (
                                        <tr key={label}>
                                            <th scope="row">{label}</th>
                                            <td><input type="number" min="0" aria-label={`${label} students assessed`} value={r.assessed} onChange={e => setCount(i, 'assessed', e.target.value)} /></td>
                                            <td><input type="number" min="0" aria-label={`${label} students at or above target`} value={r.attained} onChange={e => setCount(i, 'attained', e.target.value)} /></td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <>
                        <label className={styles.field}>
                            Number of questions
                            <input type="number" min="1" max={MAX_Q} value={questions.length} onChange={e => setQCount(e.target.value)} />
                        </label>
                        <div className={styles.scroll}>
                            <table className={styles.table}>
                                <thead>
                                    <tr><th></th>{questions.map((_, i) => <th key={i}>Q{i + 1}</th>)}</tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th scope="row">Max marks</th>
                                        {questions.map((q, i) => (
                                            <td key={i}><input type="number" min="0" aria-label={`Q${i + 1} maximum marks`} value={q.max} onChange={e => setQ(i, 'max', e.target.value)} /></td>
                                        ))}
                                    </tr>
                                    <tr>
                                        <th scope="row">CO tag</th>
                                        {questions.map((q, i) => (
                                            <td key={i}>
                                                <select aria-label={`Q${i + 1} course outcome`} value={q.co} onChange={e => setQ(i, 'co', e.target.value)}>
                                                    {coLabels.map((l, c) => <option key={l} value={c + 1}>{l}</option>)}
                                                </select>
                                            </td>
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <label className={styles.field}>
                            Student marks: one student per line, an ID first, then one mark per question in the order above. Paste straight from a spreadsheet. Type AB for an absent student. A blank cell counts as zero.
                            <textarea rows="6" value={marksText} onChange={e => setMarksText(e.target.value)} spellCheck="false" />
                        </label>
                        <p className={styles.note}>
                            {students.length} rows read, {students.filter(s => s.absent).length} absent.
                            {badRows.length > 0 && <span className={styles.warn}> Rows skipped (not a number): {badRows.slice(0, 5).join(', ')}{badRows.length > 5 ? '…' : ''}</span>}
                        </p>
                    </>
                )}
            </section>

            <section className={styles.card} aria-labelledby="co-h">
                <h2 id="co-h" className={styles.h2}>3. CO attainment</h2>
                <p className={styles.note}>Indirect level: your course-exit survey result for each CO, already converted to 0 to 3.</p>
                <div className={styles.scroll}>
                    <table className={styles.table}>
                        <thead>
                            <tr><th>CO</th><th>Direct attainment</th><th>Direct level</th><th>Indirect level (0 to 3)</th><th>CO attainment</th></tr>
                        </thead>
                        <tbody>
                            {coLabels.map((label, i) => (
                                <tr key={label}>
                                    <th scope="row">{label}</th>
                                    <td>{mode === 'marks' && rows[i]?.max === 0 ? 'No question tagged' : pct(co[i].share)}</td>
                                    <td>{co[i].direct ?? '–'}</td>
                                    <td>
                                        <input
                                            type="number" min="0" max="3" step="0.1"
                                            aria-label={`${label} indirect level`}
                                            value={indirect[i] ?? ''}
                                            disabled={directPct === 100}
                                            onChange={e => setInd(i, e.target.value)}
                                        />
                                    </td>
                                    <td className={styles.result}>{fmt(co[i].blended)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className={styles.card} aria-labelledby="po-h">
                <h2 id="po-h" className={styles.h2}>4. CO-PO matrix and PO attainment</h2>
                <p className={styles.note}>Enter 1, 2 or 3 where a CO supports a PO or PSO; leave it blank where it does not.</p>
                <div className={styles.scroll}>
                    <table className={styles.table}>
                        <thead>
                            <tr><th>CO</th>{poLabels.map(l => <th key={l}>{l}</th>)}</tr>
                        </thead>
                        <tbody>
                            {coLabels.map((label, c) => (
                                <tr key={label}>
                                    <th scope="row">{label} ({fmt(co[c].blended)})</th>
                                    {poLabels.map((l, p) => (
                                        <td key={l}>
                                            <select aria-label={`${label} to ${l} strength`} value={matrix[c]?.[p] || 0} onChange={e => setCell(c, p, e.target.value)}>
                                                <option value="0">-</option>
                                                <option value="1">1</option>
                                                <option value="2">2</option>
                                                <option value="3">3</option>
                                            </select>
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <th scope="row">Attainment</th>
                                {poLabels.map((l, p) => <td key={l} className={styles.result}>{fmt(po[p])}</td>)}
                            </tr>
                        </tfoot>
                    </table>
                </div>
                <button type="button" className={styles.clear} onClick={clearAll}>Clear the sample data</button>
            </section>
        </div>
    )
}
