'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import SiteHeader from '../../../components/shared/SiteHeader'
import SiteFooter from '../../../components/shared/SiteFooter'
import BookDemoForm from '../../../components/BookDemoForm'

const Reveal = ({ children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }} viewport={{ once: true, margin: '-60px' }}>{children}</motion.div>
)

export default function TeacherNotesPage() {
  return (
    <div style={{ background: '#FCFCF7', color: '#1A2421', fontFamily: "'Outfit', sans-serif", overflowX: 'hidden' }}>
      <SiteHeader />
      <section style={{ position: 'relative', paddingTop: '8rem', paddingBottom: '7rem', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(28,95,32,0.07) 1.5px, transparent 1.5px)', backgroundSize: '36px 36px', maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', position: 'relative', zIndex: 2 }}>
          <Reveal>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 600, marginBottom: '3rem' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>arrow_back</span>Back to Home
            </Link>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
            <div>
              <Reveal delay={0.05}>
                <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(2.5rem, 4.5vw, 4.5rem)', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-0.04em', marginBottom: '1.5rem' }}>
                  Lecture notes,<br />
                  <span style={{ background: 'linear-gradient(135deg, #1C5F20 0%, #BF9B30 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>in development.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <a href="#demo" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2.25rem', background: '#1C5F20', color: 'white', borderRadius: '9999px', fontWeight: 800, fontSize: '1rem', textDecoration: 'none', boxShadow: '0 12px 32px rgba(28,95,32,0.28)', transition: 'all 0.25s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none' }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>event</span>
                  Book a demo
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" style={{ padding: '7rem 0', background: '#1A2421' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}>
          <Reveal>
            <span className="material-symbols-outlined" style={{ fontSize: '3rem', color: '#1C5F20', marginBottom: '1.5rem', display: 'block' }}>cast_for_education</span>
          </Reveal>
          <Reveal delay={0.1}><BookDemoForm /></Reveal>
        </div>
      </section>
      <SiteFooter />
      <style>{`@media (max-width: 900px) { div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; } div[style*="grid-template-columns: repeat(3,1fr)"] { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  )
}
