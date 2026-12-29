'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import SiteHeader from '../../../components/shared/SiteHeader'
import SiteFooter from '../../../components/shared/SiteFooter'
import BookDemoForm from '../../../components/BookDemoForm'
import QuickAnswers from '../../../components/shared/QuickAnswers'

const FAQS = [
  { q: 'Does this replace our human moderation committee?', a: 'No. Moderation stays with your committee; BigChalkBox supports the review.' },
]

const Reveal = ({ children, delay = 0 }) => (
  <motion.div initial={{ y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true, margin: '-60px' }}>
    {children}
  </motion.div>
)

export default function QPModerationPage({ answer = null }) {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div style={{ background: 'var(--color-cream)', color: 'var(--color-ink)', fontFamily: 'var(--font-sans)', overflowX: 'hidden' }}>
      <SiteHeader />
      
      {/* ── HERO ── */}
      <section style={{ position: 'relative', paddingTop: '8rem', paddingBottom: '7rem', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(20,90,56,0.07) 1.5px, transparent 1.5px)', backgroundSize: '36px 36px', maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)' }} />
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', position: 'relative', zIndex: 2 }}>
          <Reveal>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-ink-soft)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600, marginBottom: '3rem', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--color-gold)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-ink-soft)'}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>arrow_back</span>Back to Home
            </Link>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '5rem', alignItems: 'center' }}>
            <div>
              <Reveal>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 1rem', background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: '9999px', fontSize: '0.72rem', fontWeight: 900, color: '#15803d', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'bcbPulse 2s infinite' }} />Live — Active
                  </span>
                  <span style={{ padding: '0.35rem 1rem', background: 'rgba(20,90,56,0.08)', border: '1px solid rgba(20,90,56,0.2)', borderRadius: '9999px', fontSize: '0.72rem', fontWeight: 900, color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Question Paper Moderation</span>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(2.5rem, 4.5vw, 4.5rem)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.04em', marginBottom: '1.5rem' }}>
                  Question Paper Moderation
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p style={{ fontSize: '1.15rem', color: 'var(--color-ink-soft)', fontWeight: 500, lineHeight: 1.75, maxWidth: '480px', marginBottom: '2.5rem' }}>
                  Question paper moderation from BigChalkBox. Book a demo to see it on your own papers.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <a href="#demo" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.95rem 2rem', background: 'var(--color-gold)', color: 'white', borderRadius: '9999px', fontWeight: 700, fontSize: '0.95rem', textDecoration: 'none', transition: 'all 0.25s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.background = 'var(--color-gold-light)' }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.background = 'var(--color-gold)' }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>event_available</span>
                    Get Free Demo
                  </a>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      <QuickAnswers items={[
        ["Which question paper moderation software can universities use?", "BigChalkBox supports question paper moderation for universities, while your committee keeps the decision. Its generated papers include a per-question table of marks, unit, difficulty and Bloom's level, and Exam Vault keeps them encrypted with an approval trail."],
      ]} />

      {/* VIDEO TUTORIAL */}
      <section style={{ padding: '6rem 0 2rem', background: 'var(--color-cream)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 1.5rem' }}>
          <Reveal>
            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '1rem', border: '1px solid var(--color-border)', boxShadow: '0 24px 64px rgba(0,0,0,0.06)' }}>
              <iframe
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                src="https://www.youtube.com/embed/u5cW1WLE958"
                title="Question Paper Moderation Tutorial"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: '7rem 0', background: 'var(--color-cream)', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ maxWidth: '740px', margin: '0 auto', padding: '0 1.5rem' }}>
          <Reveal>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <p style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '1rem' }}><span style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', background: 'var(--color-gold)', display: 'inline-block' }} />FAQs</p>
              <h2 style={{ fontFamily: 'var(--font-sans)', fontSize: 'clamp(2rem,4vw,2.75rem)', fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.025em' }}>Common Questions</h2>
            </div>
          </Reveal>
          {FAQS.map((f, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div style={{ marginBottom: '0.75rem', background: 'var(--color-cream-dark)', border: `1px solid ${openFaq === i ? `var(--color-gold)` : 'var(--color-border)'}`, borderRadius: '0.75rem', overflow: 'hidden', transition: 'all 0.2s' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1.35rem 1.5rem', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontSize: '1rem', fontWeight: 600, color: 'var(--color-ink)', fontFamily: 'var(--font-sans)', transition: 'color 0.2s' }}>
                  {f.q}
                  <span className="material-symbols-outlined" style={{ fontSize: '1.2rem', color: openFaq === i ? 'var(--color-gold)' : 'var(--color-ink-soft)', flexShrink: 0, transition: 'transform 0.3s', transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0deg)' }}>add</span>
                </button>
                <motion.div initial={false} animate={{ height: openFaq === i ? 'auto' : 0, opacity: openFaq === i ? 1 : 0 }} transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }} style={{ overflow: 'hidden' }}>
                  <p style={{ padding: '0 1.5rem 1.35rem', color: 'var(--color-ink-soft)', fontSize: '0.95rem', lineHeight: 1.8, fontWeight: 500, margin: 0 }}>{f.a}</p>
                </motion.div>
              </div>
            </Reveal>
          ))}
          <p style={{ marginTop: '1.5rem', color: 'var(--color-ink-soft)', fontSize: '0.95rem', lineHeight: 1.8, fontWeight: 500 }}>
            Preparing for a moderation meeting? Read our <Link href="/blog/question-paper-moderation-checklist" style={{ color: 'var(--color-gold)', fontWeight: 600 }}>question paper moderation checklist</Link> and how to <Link href="/blog/how-to-map-exam-questions-to-blooms-taxonomy" style={{ color: 'var(--color-gold)', fontWeight: 600 }}>map exam questions to Bloom&apos;s Taxonomy</Link>.
          </p>
          {/* QuickPass line: fact-checker's wording (hive/factchecks/about-pages-1229.md rows 20-21); links only otherwise */}
          <h3 style={{ marginTop: '2.5rem', marginBottom: '0.75rem', fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-ink)' }}>Related: QuickPass paper analysis</h3>
          <p style={{ color: 'var(--color-ink-soft)', fontSize: '0.95rem', lineHeight: 1.8, fontWeight: 500, margin: 0 }}>
            QuickPass™ paper analysis, part of BigChalkBox&apos;s answer sheet evaluation, checks a draft question paper before the exam and returns a quality report with recommendations and a Paper Health Score from 0 to 100. <Link href="/products/dases" style={{ color: 'var(--color-gold)', fontWeight: 600 }}>See BigChalkBox&apos;s evaluation</Link>
          </p>
          <ul style={{ marginTop: '1rem', paddingLeft: '1.25rem', color: 'var(--color-ink-soft)', fontSize: '0.95rem', lineHeight: 1.8, fontWeight: 500 }}>
            <li><Link href="/blog/question-paper-moderation-policy-template" style={{ color: 'var(--color-gold)', fontWeight: 600 }}>Question paper moderation policy template</Link></li>
            <li><Link href="/blog/what-is-question-paper-moderation" style={{ color: 'var(--color-gold)', fontWeight: 600 }}>What is question paper moderation?</Link></li>
            <li><Link href="/blog/question-paper-moderation-checklist" style={{ color: 'var(--color-gold)', fontWeight: 600 }}>Question paper moderation checklist</Link></li>
          </ul>
        </div>
      </section>

      {answer}

      <div id="demo" style={{ background: 'var(--color-cream)' }}><BookDemoForm /></div>
      <SiteFooter />
      
      <style>{`
        @keyframes bcbPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
        @media (max-width: 900px) {
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          div[style*="grid-template-columns: repeat(2,1fr)"] { grid-template-columns: 1fr !important; }
          div[style*="grid-template-columns: repeat(4,1fr)"] { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </div>
  )
}
