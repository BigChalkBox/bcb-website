'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import '../landing/LandingPage.css' // Needed for ft-shell and other landing page styles
import './SiteFooter.css' // New professional footer styles

export default function SiteFooter() {
    const pathname = usePathname()
    const hideCta = pathname === '/pricing' || pathname === '/about'

    const statsRef = useRef(null)
    const statsInView = useInView(statsRef, { once: true, margin: "-100px" })

    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
    }

    const [email, setEmail] = useState('')
    const [status, setStatus] = useState({ state: 'idle', msg: '' })

    const handleSubscribe = async (e) => {
        e.preventDefault()
        setStatus({ state: 'loading', msg: 'Subscribing...' })
        
        const data = {
            email: email,
            created_at: new Date().toLocaleString('en-IN'),
            comments: 'Newsletter Subscriber'
        }
        
        try {
            const res = await fetch('https://sheetdb.io/api/v1/vksbsahrgkwky', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ data: [data] }),
            })
            if (res.ok) {
                setStatus({ state: 'success', msg: 'Subscribed successfully!' })
                setEmail('')
                setTimeout(() => setStatus({ state: 'idle', msg: '' }), 4000)
            } else {
                setStatus({ state: 'error', msg: 'Something went wrong.' })
            }
        } catch {
            setStatus({ state: 'error', msg: 'Network error.' })
        }
    }

    return (
        <footer>
            {/* ====================================================
                PROFESSIONAL SITE LINKS & NEWSLETTER
            ==================================================== */}
            <div className="ft-links-shell">
                <div className="ft-links-divider"></div>
                
                <div className="ft-links-grid">
                    {/* Brand & Newsletter Column */}
                    <div className="ft-brand-col">
                        <Link href="/" className="ft-brand-logo">
                            <img src="/logo_new/logo.png" alt="BigChalkBox Logo" />
                            <span className="nav-logo-text-solid" style={{ fontFamily: "'Amaranth', sans-serif" }}><span className="accent">Big</span>Chalk<span className="accent">Box</span></span>
                        </Link>
                        <p className="ft-brand-desc">
                            Comprehensive EdTech Automation Suite. Powering institutions with AI-driven grading, moderation, and content generation.
                        </p>
                        
                        <img
                            className="ft-inception-badge"
                            src="/badges/nvidia-inception-program-badge.svg"
                            alt="NVIDIA Inception Program member"
                            width="139"
                            height="60"
                            loading="lazy"
                        />
                        <p className="ft-inception-text">BCBX Innovations Pvt. Ltd. is a member of NVIDIA Inception.</p>
                        <p className="ft-inception-legal">© 2025 NVIDIA, the NVIDIA logo, and NVIDIA Inception are trademarks and/or registered trademarks of NVIDIA Corporation in the U.S. and other countries.</p>

                        <div className="ft-newsletter">
                            <p className="ft-col-title">Stay Updated</p>
                            <form className="ft-newsletter-form" onSubmit={handleSubscribe}>
                                <input 
                                    type="email" 
                                    placeholder="Enter your email" 
                                    required 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={status.state === 'loading'}
                                />
                                <button type="submit" disabled={status.state === 'loading'}>
                                    {status.state === 'loading' ? '...' : 'Subscribe'}
                                </button>
                            </form>
                            {status.msg && (
                                <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: status.state === 'error' ? '#ef4444' : 'var(--color-gold)' }}>
                                    {status.msg}
                                </p>
                            )}
                        </div>

                        {/* AWS Startups Badge */}
                        <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '0.75rem', color: 'rgba(0,0,0,0.5)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Backed by</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <img src="/aws-logo.svg" alt="AWS" style={{ height: '22px', objectFit: 'contain' }} />
                                <span style={{ fontSize: '1rem', fontWeight: 700, color: '#232F3E', fontFamily: 'system-ui, -apple-system, sans-serif', paddingTop: '2px' }}>Startups</span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Products Column */}
                    <div className="ft-links-col">
                        <p className="ft-col-title">Products</p>
                        <ul>
                            <li>
                                <Link href="/products/dases">
                                    Answer Sheet Evaluation
                                    <span className="ft-live-badge">Live</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/products/qp-moderation">
                                    Question Paper Moderation
                                    <span className="ft-live-badge">Live</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/products/qp-generation">
                                    Question Paper Generation
                                    <span className="ft-live-badge">Live</span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources Column */}
                    <div className="ft-links-col">
                        <p className="ft-col-title">Resources</p>
                        <ul>
                            <li>
                                <Link href="/api-docs" style={{ color: 'var(--color-gold)', fontWeight: 600 }}>
                                    API Documentation
                                    <span className="ft-live-badge" style={{ background: 'var(--color-gold)', color: 'white' }}>New</span>
                                </Link>
                            </li>
                            <li><Link href="/#book-demo">Book a Demo</Link></li>
                            <li><Link href="/pricing">Pricing</Link></li>
                            <li><Link href="/blog">Blog</Link></li>
                        </ul>
                        <p className="ft-col-title" style={{ marginTop: '1.5rem' }}>Find us online</p>
                        <ul>
                            <li>
                                <a href="https://www.youtube.com/@bigchalkbox_ai" target="_blank" rel="noopener noreferrer">
                                    YouTube
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div className="ft-links-col">
                        <p className="ft-col-title">Company</p>
                        <ul>
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/#contact">Contact</Link></li>
                            <li><Link href="/solutions">Solutions</Link></li>
                            <li><Link href="/careers">Careers</Link></li>
                        </ul>
                    </div>
                </div>
                
                {/* Bottom Legal / Copyright Bar */}
                <div className="ft-bottom">
                    <div className="ft-bottom-text">
                        © {new Date().getFullYear()} BCBX INNOVATIONS PRIVATE LIMITED. All rights reserved.
                    </div>
                    <div className="ft-bottom-links">
                        <Link href="/privacy">Privacy Policy</Link>
                        <span className="ft-bottom-sep">·</span>
                        <Link href="/terms">Terms of Service</Link>
                        <span className="ft-bottom-sep">·</span>
                        <span className="ft-bottom-text" style={{ color: 'rgba(0,0,0,0.5)' }}>Registered under MCA</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
