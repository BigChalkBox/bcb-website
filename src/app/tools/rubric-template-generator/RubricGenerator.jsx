'use client'

import { useState } from 'react'
import { checkRubric, rubricToTsv } from '@/lib/rubric'
import styles from '../co-po-attainment-calculator/Calculator.module.css'

// Print only the generated table, whatever the site header and footer contain
export const PRINT_CSS = `@media print {
  body * { visibility: hidden; }
  [data-print-area], [data-print-area] * { visibility: visible; }
  [data-print-area] { position: absolute; left: 0; top: 0; width: 100%; }
  [data-print-area] th, [data-print-area] td { border: 1px solid #000; white-space: normal; color: #000; }
}`

// Sample = the illustrative 6-mark example in /blog/what-are-rubric-criteria
const SAMPLE = {
    question: 'Explain why binary search needs a sorted list.',
    total: 6,
    criteria: [
        { name: 'Concept', earns: 'States that each step discards half the list using the order', partial: '', marks: 3 },
        { name: 'Reason', earns: 'Explains that without order the discarded half may hold the target', partial: '', marks: 2 },
        { name: 'Clarity', earns: 'Answer is clear and in logical order', partial: '', marks: 1 },
    ],
}
const MAX_CRITERIA = 12
const blank = () => ({ name: '', earns: '', partial: '', marks: '' })

export default function RubricGenerator() {
    const [question, setQuestion] = useState(SAMPLE.question)
    const [total, setTotal] = useState(SAMPLE.total)
    const [criteria, setCriteria] = useState(SAMPLE.criteria)
    const [copied, setCopied] = useState('')

    const check = checkRubric(criteria, total)
    const set = (i, key, v) => setCriteria(prev => prev.map((c, j) => (j === i ? { ...c, [key]: v } : c)))
    const add = () => setCriteria(prev => (prev.length < MAX_CRITERIA ? [...prev, blank()] : prev))
    const remove = i => setCriteria(prev => (prev.length > 1 ? prev.filter((_, j) => j !== i) : prev))
    const move = (i, d) =>
        setCriteria(prev => {
            const j = i + d
            if (j < 0 || j >= prev.length) return prev
            const next = prev.slice()
            ;[next[i], next[j]] = [next[j], next[i]]
            return next
        })
    const clearAll = () => {
        setQuestion('')
        setTotal('')
        setCriteria([blank(), blank(), blank()])
    }
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(rubricToTsv(question, total, criteria))
            setCopied('Copied. Paste into Word or a spreadsheet.')
        } catch {
            setCopied('Copy did not work in this browser. Select the table and copy it instead.')
        }
    }

    return (
        <div className={styles.calc}>
            <section className={styles.card} aria-labelledby="q-h">
                <h2 id="q-h" className={styles.h2}>1. The question</h2>
                <div className={styles.grid}>
                    <label className={styles.field} style={{ gridColumn: '1 / -1' }}>
                        Question (optional)
                        <input type="text" value={question} onChange={e => setQuestion(e.target.value)} />
                    </label>
                    <label className={styles.field}>
                        Question total marks
                        <input type="number" min="0" step="0.5" value={total} onChange={e => setTotal(e.target.value)} />
                    </label>
                </div>
            </section>

            <section className={styles.card} aria-labelledby="c-h">
                <h2 id="c-h" className={styles.h2}>2. Criteria</h2>
                <p className={styles.note}>
                    One observable thing per criterion, each with its own marks. Say what earns the marks, and decide in advance
                    what a partly correct answer earns.
                </p>
                {criteria.map((c, i) => (
                    <fieldset key={i} className={styles.card} style={{ marginBottom: '0.75rem' }}>
                        <legend className={styles.note}>Criterion {i + 1}</legend>
                        <div className={styles.grid}>
                            <label className={styles.field}>
                                Name
                                <input type="text" value={c.name} onChange={e => set(i, 'name', e.target.value)} />
                            </label>
                            <label className={styles.field}>
                                Marks
                                <input type="number" min="0" step="0.5" value={c.marks} onChange={e => set(i, 'marks', e.target.value)} />
                            </label>
                            <label className={styles.field} style={{ gridColumn: '1 / -1' }}>
                                What earns the marks
                                <input type="text" value={c.earns} onChange={e => set(i, 'earns', e.target.value)} />
                            </label>
                            <label className={styles.field} style={{ gridColumn: '1 / -1' }}>
                                Partly correct earns (optional)
                                <input type="text" value={c.partial} onChange={e => set(i, 'partial', e.target.value)} />
                            </label>
                        </div>
                        {check.rows[i].issues.map(msg => <p key={msg} className={styles.warn}>{msg}</p>)}
                        <div className={styles.tabs}>
                            <button type="button" className={styles.tab} onClick={() => move(i, -1)} disabled={i === 0}>Move up</button>
                            <button type="button" className={styles.tab} onClick={() => move(i, 1)} disabled={i === criteria.length - 1}>Move down</button>
                            <button type="button" className={styles.tab} onClick={() => remove(i)} disabled={criteria.length === 1}>Remove</button>
                        </div>
                    </fieldset>
                ))}
                <div className={styles.tabs}>
                    <button type="button" className={styles.tabOn} onClick={add} disabled={criteria.length >= MAX_CRITERIA}>Add a criterion</button>
                    <button type="button" className={styles.clear} onClick={clearAll}>Clear the sample</button>
                </div>
            </section>

            <section className={styles.card} aria-labelledby="r-h">
                <h2 id="r-h" className={styles.h2}>3. Your rubric</h2>
                <p className={check.diff === 0 ? styles.note : styles.warn} role="status">
                    {check.diff === null
                        ? `Criteria add up to ${check.sum}. Enter the question total to check it.`
                        : check.diff === 0
                            ? `Criteria add up to ${check.sum}, the question total.`
                            : `Criteria add up to ${check.sum}, but the question total is ${total} (${check.diff > 0 ? '+' : ''}${check.diff}).`}
                </p>
                <style>{PRINT_CSS}</style>
                <div data-print-area="" style={{ marginBottom: '0.75rem' }}>
                    {question && <p style={{ margin: '0 0 0.5rem' }}><strong>Question:</strong> {question}</p>}
                    <div className={styles.scroll}>
                        <table className={styles.table}>
                            <thead>
                                <tr><th>Criterion</th><th>What earns the marks</th><th>Partly correct earns</th><th>Marks</th><th>Marks awarded</th></tr>
                            </thead>
                            <tbody>
                                {criteria.map((c, i) => (
                                    <tr key={i}>
                                        <th scope="row">{c.name || '–'}</th>
                                        <td style={{ whiteSpace: 'normal' }}>{c.earns}</td>
                                        <td style={{ whiteSpace: 'normal' }}>{c.partial}</td>
                                        <td>{c.marks}</td>
                                        <td></td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot>
                                <tr><th scope="row">Total</th><td></td><td></td><td className={styles.result}>{check.sum}</td><td></td></tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
                <div className={styles.tabs}>
                    <button type="button" className={styles.tabOn} onClick={() => window.print()}>Print</button>
                    <button type="button" className={styles.tab} onClick={copy}>Copy as a table</button>
                </div>
                {copied && <p className={styles.note} role="status">{copied}</p>}
            </section>
        </div>
    )
}
