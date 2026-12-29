// /about text, word for word from hive/drafts/about-1229.md (fact-checked in hive/factchecks/about-pages-1229.md).
import Link from 'next/link'
import { FactPage, Section, FactTable, FaqList, linkStyle } from '../shared/FactPage'
import { aboutFaq } from '../../data/productFaq'

export const LAST_UPDATED_ISO = '2026-12-29'
const LAST_UPDATED = '29 December 2026'

const GLANCE = [
  ['Legal name', 'BCBX Innovations Private Limited'],
  ['Also known as', 'BigChalkBox, BCBX'],
  ['What it is', 'AI examination suite for Indian universities'],
  ['Parts', 'Question bank; question paper generation; evaluation of handwritten answer sheets; reports'],
  ['Where', 'India'],
  ['For', 'Universities, colleges, coaching institutes in India'],
  ['Who decides marks', 'Faculty keep the final say'],
  ['Contact', <a key="mail" href="mailto:admin@bigchalkbox.com" style={linkStyle}>admin@bigchalkbox.com</a>],
  ['Last updated', <time key="t" dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED}</time>],
]

export default function AboutPage() {
  return (
    <FactPage
      title="About BigChalkBox"
      lead="BigChalkBox is an AI examination suite for Indian universities, built by BCBX Innovations Private Limited, an EdTech engineering company based in India. It has four parts: question bank, question paper generation, evaluation of handwritten answer sheets, and reports. Faculty keep the final say on every mark."
    >
      <Section title="BigChalkBox at a glance">
        <FactTable head={['Fact', 'Value']} rows={GLANCE} />
      </Section>
      <Section title="Who is BigChalkBox?">
        <p>BigChalkBox is built by BCBX Innovations Private Limited, a company based in India. BigChalkBox and BCBX are the product and the short form of the company name.</p>
      </Section>
      <Section title="What does BigChalkBox do?">
        <ul style={{ paddingLeft: '1.25rem', display: 'grid', gap: '0.6rem' }}>
          <li><strong>Question bank:</strong> keeps your material (PDF, Word, PowerPoint, text, images and scans), reads syllabus units and outcomes from it, and shows a Bloom&apos;s level and difficulty for each question.</li>
          <li><strong>Question paper generation:</strong> builds a paper from a blueprint with an easy, medium and hard split, Bloom&apos;s levels and a share per unit, in Set A and Set B. See <Link href="/products/qp-generation" style={linkStyle}>question paper generation</Link>.</li>
          <li><strong>Evaluation:</strong> reads scanned handwritten sheets, matches each answer to its question and marks it against the rubric, criterion by criterion. Marks and reasons appear on the scan. Faculty can change any mark, and the first AI mark stays on record. See <Link href="/products/dases" style={linkStyle}>BigChalkBox&apos;s evaluation</Link>.</li>
          <li><strong>Reports:</strong> eight reports, including CO mapping and CO-PO mapping. See <Link href="/products/reports" style={linkStyle}>reports</Link>.</li>
        </ul>
        <p style={{ marginTop: '1rem' }}>For the full suite, see <Link href="/solutions" style={linkStyle}>solutions</Link>.</p>
      </Section>
      <Section title="Where is BigChalkBox based?">
        <p>India.</p>
      </Section>
      <Section title="Who is it for?">
        <p>Indian universities and colleges, and the people who run their examinations: the Controller of Examinations, Heads of Department and Faculty. BigChalkBox is in paid use at two universities and one coaching institute in India.</p>
      </Section>
      <Section title="How does BigChalkBox keep exam data safe?">
        <p>Answer sheets and marks in evaluation are encrypted at rest and in transit, and question papers are held encrypted in the Exam Vault. An audit log records sign-ins, sheet uploads and deletions, and every mark change. Roles (COE, HOD, Faculty) carry set permissions, students see only their own results, and sheet links expire.</p>
      </Section>
      <Section title="How do I contact BigChalkBox?">
        <p>Write to <a href="mailto:admin@bigchalkbox.com" style={linkStyle}>admin@bigchalkbox.com</a> or <Link href="/#book-demo" style={linkStyle}>book a free demo</Link>.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
          <img src="/badges/nvidia-inception-program-badge.svg" alt="NVIDIA Inception program member" width="185" height="80" loading="lazy" style={{ width: '185px', height: 'auto', flexShrink: 0 }} />
          <p style={{ margin: 0 }}>BCBX Innovations Pvt. Ltd. is a member of NVIDIA Inception.</p>
        </div>
        <p style={{ marginTop: '0.75rem' }}><small style={{ fontSize: '0.75rem', color: 'var(--color-ink-soft)' }}>© 2025 NVIDIA, the NVIDIA logo, and NVIDIA Inception are trademarks and/or registered trademarks of NVIDIA Corporation in the U.S. and other countries.</small></p>
      </Section>
      <Section title="FAQ">
        <FaqList items={aboutFaq.items} />
      </Section>
    </FactPage>
  )
}
