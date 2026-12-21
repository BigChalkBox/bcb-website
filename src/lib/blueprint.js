// Question paper blueprint arithmetic, same method as /blog/question-paper-blueprint-template.
// Pure functions, no I/O.

export const DIFFICULTIES = ['Easy', 'Medium', 'Hard']
export const BLOOM_LEVELS = ['1 Remember', '2 Understand', '3 Apply', '4 Analyse', '5 Evaluate', '6 Create']

const r2 = v => Math.round(v * 100) / 100
const n = v => (v === '' || v === null || v === undefined || Number.isNaN(Number(v)) ? 0 : Number(v))

// shares: percentages for one split. Marks = share x total / 100.
export function splitTargets(shares, total) {
    const sum = r2(shares.reduce((s, v) => s + n(v), 0))
    return { sum, ok: sum === 100, marks: shares.map(v => r2((n(v) * n(total)) / 100)) }
}

// questions: [{ marks, unit, difficulty, level }] where unit/difficulty/level are 0-based indexes
// Returns the marks per category for one key.
export function tally(questions, key, count) {
    const out = Array(count).fill(0)
    for (const q of questions) {
        const i = Number(q[key])
        if (Number.isInteger(i) && i >= 0 && i < count) out[i] += n(q.marks)
    }
    return out.map(r2)
}

// One split: target marks from the blueprint, actual marks from the questions, difference = actual - target
export function compareSplit(shares, total, questions, key) {
    const t = splitTargets(shares, total)
    const actual = tally(questions, key, shares.length)
    const diff = actual.map((a, i) => r2(a - t.marks[i]))
    return { ...t, actual, diff, matches: t.ok && diff.every(d => d === 0) }
}

export function paperTotal(questions) {
    return r2(questions.reduce((s, q) => s + n(q.marks), 0))
}
