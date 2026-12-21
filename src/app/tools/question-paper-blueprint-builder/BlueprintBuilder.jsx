'use client'

import { useState } from 'react'
import { BLOOM_LEVELS, DIFFICULTIES, compareSplit, paperTotal } from '@/lib/blueprint'
import styles from '../co-po-attainment-calculator/Calculator.module.css'
import { PRINT_CSS } from '../rubric-template-generator/RubricGenerator'

// Sample = the illustrative 100-mark Database Systems example in /blog/question-paper-blueprint-template
const SAMPLE_QUESTIONS = [
    [5, 1, 0, 1], [5, 2, 0, 1], [5, 3, 0, 1], [5, 3, 1, 2], [5, 4, 2, 2], [5, 5, 0, 1],
    [5, 5, 0, 2], [5, 5, 1, 2], [15, 1, 0, 3], [15, 2, 1, 3], [15, 3, 1, 3], [15, 4, 2, 4],
].map(([marks, unit, difficulty, level]) => ({ marks, unit: unit - 1, difficulty, level: level - 1 }))
const MAX_UNITS = 10
const MAX_QUESTIONS = 60

const fmt = v => (Number.isInteger(v) ? String(v) : v.toFixed(2))
const signed = v => (v > 0 ? `+${fmt(v)}` : fmt(v))
const clampInt = (v, lo, hi) => Math.min(hi, Math.max(lo, parseInt(v, 10) || lo))

function SplitTable({ title, labels, shares, onShare, cmp, hasQuestions }) {
    return (
        <div className={styles.scroll}>
            <table className={styles.table}>
                <caption className={styles.note} style={{ textAlign: 'left' }}>{title}</caption>
                <thead>
                    <tr><th></th><th>Share (%)</th><th>Blueprint marks</th>{hasQuestions && <><th>Paper marks</th><th>Difference</th></>}</tr>
                </thead>
                <tbody>
                    {labels.map((label, i) => (
                        <tr key={label}>
                            <th scope="row">{label}</th>
                            <td><input type="number" min="0" max="100" aria-label={`${title}: ${label} share`} value={shares[i] ?? ''} onChange={e => onShare(i, e.target.value)} /></td>
                            <td>{fmt(cmp.marks[i])}</td>
                            {hasQuestions && (
                                <>
                                    <td>{fmt(cmp.actual[i])}</td>
                                    <td className={cmp.diff[i] === 0 ? undefined : styles.warn}>{signed(cmp.diff[i])}</td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    <tr>
                        <th scope="row">Total</th>
                        <td className={cmp.ok ? styles.result : styles.warn}>{fmt(cmp.sum)}%</td>
                        <td>{fmt(cmp.marks.reduce((s, v) => s + v, 0))}</td>
                        {hasQuestions && <><td>{fmt(cmp.actual.reduce((s, v) => s + v, 0))}</td><td></td></>}
                    </tr>
                </tfoot>
            </table>
            {!cmp.ok && <p className={styles.warn}>This split totals {fmt(cmp.sum)}%. It must total 100%.</p>}
        </div>
    )
}

export default function BlueprintBuilder() {
    const [total, setTotal] = useState(100)
    const [unitCount, setUnitCount] = useState(5)
    const [diffShares, setDiffShares] = useState([40, 40, 20])
    const [bloomShares, setBloomShares] = useState([20, 20, 45, 15, 0, 0])
    const [unitShares, setUnitShares] = useState([20, 20, 25, 20, 15])
    const [questions, setQuestions] = useState(SAMPLE_QUESTIONS)
    const [copied, setCopied] = useState('')

    const units = Array.from({ length: unitCount }, (_, i) => `Unit ${i + 1}`)
    const uShares = Array.from({ length: unitCount }, (_, i) => unitShares[i] ?? '')
    const has = questions.length > 0
    const cmpD = compareSplit(diffShares, total, questions, 'difficulty')
    const cmpB = compareSplit(bloomShares, total, questions, 'level')
    const cmpU = compareSplit(uShares, total, questions, 'unit')
    const qTotal = paperTotal(questions)
    const untagged = questions.filter(q => q.unit >= unitCount).length

    const setShare = setter => (i, v) => setter(prev => {
        const next = prev.slice()
        next[i] = v === '' ? '' : Number(v)
        return next
    })
    const setQ = (i, key, v) => setQuestions(prev => prev.map((q, j) => (j === i ? { ...q, [key]: Number(v) } : q)))
    const addQ = () => setQuestions(prev => (prev.length < MAX_QUESTIONS ? [...prev, { marks: 5, unit: 0, difficulty: 0, level: 0 }] : prev))
    const removeQ = i => setQuestions(prev => prev.filter((_, j) => j !== i))
    const clearAll = () => {
        setDiffShares(['', '', ''])
        setBloomShares(['', '', '', '', '', ''])
        setUnitShares([])
        setQuestions([])
    }

    const allMatch = has && qTotal === Number(total) && cmpD.matches && cmpB.matches && cmpU.matches && untagged === 0

    const tsv = () => {
        const rows = [`Total marks\t${total}`, '']
        const block = (name, labels, shares, cmp) => {
            rows.push(`${name}\tShare (%)\tBlueprint marks${has ? '\tPaper marks\tDifference' : ''}`)
            labels.forEach((l, i) => rows.push([l, shares[i] ?? '', fmt(cmp.marks[i]), ...(has ? [fmt(cmp.actual[i]), signed(cmp.diff[i])] : [])].join('\t')))
            rows.push('')
        }
        block('Difficulty', DIFFICULTIES, diffShares, cmpD)
        block("Bloom's level", BLOOM_LEVELS, bloomShares, cmpB)
        block('Unit', units, uShares, cmpU)
        if (has) {
            rows.push('Q\tMarks\tUnit\tDifficulty\tLevel')
            questions.forEach((q, i) => rows.push([i + 1, q.marks, q.unit + 1, DIFFICULTIES[q.difficulty], q.level + 1].join('\t')))
        }
        return rows.join('\n')
    }
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(tsv())
            setCopied('Copied. Paste into Word or a spreadsheet.')
        } catch {
            setCopied('Copy did not work in this browser. Select the tables and copy them instead.')
        }
    }

    return (
        <div className={styles.calc}>
            <style>{PRINT_CSS}</style>
            <section className={styles.card} aria-labelledby="setup-h">
                <h2 id="setup-h" className={styles.h2}>1. The paper</h2>
                <div className={styles.grid}>
                    <label className={styles.field}>
                        Total marks
                        <input type="number" min="1" value={total} onChange={e => setTotal(e.target.value === '' ? '' : Number(e.target.value))} />
                    </label>
                    <label className={styles.field}>
                        Units in the syllabus
                        <input type="number" min="1" max={MAX_UNITS} value={unitCount} onChange={e => setUnitCount(clampInt(e.target.value, 1, MAX_UNITS))} />
                    </label>
                </div>
            </section>

            <section className={styles.card} aria-labelledby="bp-h">
                <h2 id="bp-h" className={styles.h2}>2. The blueprint: three splits, each totalling 100%</h2>
                <p className={styles.note}>These are example shares. This page does not recommend a split; decide it with your course team and write it down.</p>
                <div data-print-area="">
                    <p style={{ margin: '0 0 0.5rem' }}><strong>Question paper blueprint:</strong> {total} marks</p>
                    <SplitTable title="Difficulty" labels={DIFFICULTIES} shares={diffShares} onShare={setShare(setDiffShares)} cmp={cmpD} hasQuestions={has} />
                    <SplitTable title="Bloom's level" labels={BLOOM_LEVELS} shares={bloomShares} onShare={setShare(setBloomShares)} cmp={cmpB} hasQuestions={has} />
                    <SplitTable title="Unit" labels={units} shares={uShares} onShare={setShare(setUnitShares)} cmp={cmpU} hasQuestions={has} />
                </div>
            </section>

            <section className={styles.card} aria-labelledby="q-h">
                <h2 id="q-h" className={styles.h2}>3. Check the paper against it</h2>
                <p className={styles.note}>Tag every question with its unit, difficulty and Bloom&apos;s level. The tables above then show the paper&apos;s marks next to the blueprint.</p>
                <div className={styles.scroll}>
                    <table className={styles.table}>
                        <thead>
                            <tr><th>Q</th><th>Marks</th><th>Unit</th><th>Difficulty</th><th>Bloom&apos;s level</th><th></th></tr>
                        </thead>
                        <tbody>
                            {questions.map((q, i) => (
                                <tr key={i}>
                                    <th scope="row">{i + 1}</th>
                                    <td><input type="number" min="0" step="0.5" aria-label={`Q${i + 1} marks`} value={q.marks} onChange={e => setQ(i, 'marks', e.target.value)} /></td>
                                    <td>
                                        <select aria-label={`Q${i + 1} unit`} value={q.unit} onChange={e => setQ(i, 'unit', e.target.value)}>
                                            {units.map((u, k) => <option key={u} value={k}>{u}</option>)}
                                            {q.unit >= unitCount && <option value={q.unit}>Unit {q.unit + 1} (removed)</option>}
                                        </select>
                                    </td>
                                    <td>
                                        <select aria-label={`Q${i + 1} difficulty`} value={q.difficulty} onChange={e => setQ(i, 'difficulty', e.target.value)}>
                                            {DIFFICULTIES.map((d, k) => <option key={d} value={k}>{d}</option>)}
                                        </select>
                                    </td>
                                    <td>
                                        <select aria-label={`Q${i + 1} Bloom's level`} value={q.level} onChange={e => setQ(i, 'level', e.target.value)}>
                                            {BLOOM_LEVELS.map((l, k) => <option key={l} value={k}>{l}</option>)}
                                        </select>
                                    </td>
                                    <td><button type="button" className={styles.tab} onClick={() => removeQ(i)}>Remove</button></td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr><th scope="row">Total</th><td className={qTotal === Number(total) ? styles.result : styles.warn}>{fmt(qTotal)}</td><td colSpan="4"></td></tr>
                        </tfoot>
                    </table>
                </div>
                {has && qTotal !== Number(total) && <p className={styles.warn}>The questions add up to {fmt(qTotal)} marks, not {total}.</p>}
                {untagged > 0 && <p className={styles.warn}>{untagged} question(s) are tagged to a unit you removed.</p>}
                {has && <p className={allMatch ? styles.note : styles.warn} role="status">{allMatch ? 'Every total matches the blueprint.' : 'Some totals do not match the blueprint yet; see the differences above.'}</p>}
                <div className={styles.tabs}>
                    <button type="button" className={styles.tabOn} onClick={addQ} disabled={questions.length >= MAX_QUESTIONS}>Add a question</button>
                    <button type="button" className={styles.tab} onClick={() => window.print()}>Print the blueprint</button>
                    <button type="button" className={styles.tab} onClick={copy}>Copy as tables</button>
                    <button type="button" className={styles.clear} onClick={clearAll}>Clear the sample</button>
                </div>
                {copied && <p className={styles.note} role="status">{copied}</p>}
            </section>
        </div>
    )
}
