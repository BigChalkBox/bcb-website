// Answer blocks and FAQ for product pages (onsite-1219 lever 8). Text is fact-checked word for word
// (hive/factchecks/lever8-product-faq-1219.md); the FAQPage JSON-LD on each page is built from the same items.
export const dasesFaq = {
    question: 'What does BigChalkBox evaluation do?',
    answer: 'BigChalkBox evaluation reads scanned handwritten answer sheets, one PDF per student uploaded in a batch, matches each answer to its question and marks it against the rubric, criterion by criterion. Marks and reasons are annotated on the scan. Faculty can change any mark, and the first AI mark stays on record.',
    items: [
        { question: 'Which answer sheets can it mark?', answer: 'Scanned handwritten answer sheets, one PDF per student, uploaded in a batch. It also handles OR-choice questions.' },
        { question: 'Who decides the final mark?', answer: 'Faculty. They can change any mark, the first AI mark stays on record, and the audit log records every mark adjustment with the old and new total.' },
        { question: 'How is each answer marked?', answer: 'Against the rubric, criterion by criterion. Marks and reasons are annotated on the scan.' },
        { question: 'What reports come out of an evaluation?', answer: 'Eight reports, including a student report with the marked sheet, question-wise analysis, class performance, and CO and CO-PO mapping built from the outcomes and matrix the institution supplies.' },
        { question: 'Who can see the results?', answer: 'Roles are set for COE, HOD and Faculty. Students see only their own results, and sheet links expire.' },
    ],
}

export const qpModerationFaq = {
    question: 'Which BigChalkBox features help when a question paper is moderated?',
    answer: "Papers generated in BigChalkBox come with a per-question table listing marks, time, unit, difficulty, format and Bloom's level, built to a blueprint in which the easy/medium/hard split, the Bloom's levels and the share per unit each total 100%. The Question Bank catches duplicate questions, and the Exam Vault keeps papers encrypted with an approval trail.",
    items: [
        { question: 'What does a generated paper show for each question?', answer: "A per-question table with marks, time, unit, difficulty, format and Bloom's level." },
        { question: 'How is the balance of a generated paper set?', answer: "By the blueprint: the easy/medium/hard split, the Bloom's levels and the share per unit, each totalling 100%." },
        { question: 'Are repeated questions caught?', answer: 'Yes. The Question Bank catches duplicates.' },
        { question: 'How is an approved paper kept safe?', answer: 'In the Exam Vault: papers are encrypted, there is an approval trail, and release is time-locked.' },
        { question: 'Can it produce two versions of a paper?', answer: 'Yes: Set A and Set B. Ten question formats are available.' },
    ],
}

export const faqPageLd = faq => ({
    '@type': 'FAQPage',
    mainEntity: faq.items.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
})
