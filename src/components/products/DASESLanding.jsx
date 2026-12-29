'use client'

import { useState, useEffect } from 'react'
import SiteHeader from '../shared/SiteHeader'
import SiteFooter from '../shared/SiteFooter'
import Link from 'next/link'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import BookDemoForm from '../BookDemoForm'
const FadeIn = ({ children, delay = 0, className = "" }) => (
    <motion.div
        initial={{ y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true, margin: "-100px" }}
        className={className}
    >
        {children}
    </motion.div>
)
import './DASESLanding.css'
import QuickAnswers from '../shared/QuickAnswers'

export default function DASESLanding({ answer = null }) {
    const [openFaq, setOpenFaq] = useState(1)
    const [activeStep, setActiveStep] = useState(2)

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep(prev => prev >= 3 ? 1 : prev + 1)
        }, 2000)
        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        const initPlayer = () => {
            if (window.YT && window.YT.Player) {
                new window.YT.Player('dases-workflow-video', {
                    videoId: 'k13pAnWj0Tc',
                    playerVars: {
                        autoplay: 0,
                        controls: 1,
                        loop: 0,
                        playlist: 'k13pAnWj0Tc',
                        playsinline: 1,
                        rel: 0,
                        disablekb: 0,
                        fs: 1
                    },
                    events: {
                        onReady: (event) => {
                            event.target.setVolume(15);
                            event.target.getIframe().setAttribute('title', 'Answer Sheet Evaluation AI Grading Workflow Demonstration');
                        }
                    }
                });
            }
        };

        const load = () => {
            if (!window.YT) {
                const tag = document.createElement('script');
                tag.src = "https://www.youtube.com/iframe_api";
                const firstScriptTag = document.getElementsByTagName('script')[0];
                firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
                window.onYouTubeIframeAPIReady = initPlayer;
            } else {
                initPlayer();
            }
        };

        const slot = document.getElementById('dases-workflow-video');
        if (!slot || !('IntersectionObserver' in window)) { load(); return; }
        const observer = new IntersectionObserver((entries) => {
            if (entries.some(e => e.isIntersecting)) { observer.disconnect(); load(); }
        }, { rootMargin: '400px' });
        observer.observe(slot);
        return () => observer.disconnect();
    }, []);

    const workflowSteps = [
        { title: "Upload & Scan", desc: "Upload scanned answer sheets in a batch, one PDF per student." },
        { title: "AI Evaluation", desc: "Each answer is read, matched to its question and marked against the rubric." },
        { title: "Review & Publish", desc: "Faculty review the marks and reasons on the scan and change any mark; students see only their own results." }
    ]

    const faqData = [
        {
            question: "How does marking work?",
            answer: "BigChalkBox reads scanned handwritten answer sheets, matches each answer to its question and marks it against the rubric, criterion by criterion. Marks and reasons are annotated on the scan, and faculty can change any mark."
        },
        {
            question: "How many answer sheets can the system process at once?",
            answer: "Sheets are scanned, one PDF per student, and uploaded in a batch."
        },
        {
            question: "How do I get started?",
            answer: "Upload the question paper and rubric, then the scanned answer sheets; each answer is marked against the rubric, criterion by criterion, and faculty can change any mark."
        },
        {
            question: "Can I customize how the system grades?",
            answer: "Each answer is marked against the rubric, criterion by criterion."
        },
        {
            question: "Is student data secure?",
            answer: "Roles (COE, HOD, Faculty) carry set permissions, students see only their own results, sheet links expire, and the audit log records every mark change."
        }
    ]



    return (
        <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
            <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=account_tree,add,arrow_back,arrow_forward,auto_awesome,autorenew,bar_chart,block,bolt,call,cast_for_education,check,check_circle,close,cloud,deployed_code,document_scanner,download,edit,edit_note,error,event,event_available,expand_more,fact_check,format_list_numbered,groups,insights,library_books,magic_button,mail,memory,monitoring,notifications,play_circle,psychology,public,query_stats,radar,rate_review,rocket_launch,rule,school,share,target,terminal,timer,trending_up,tune,visibility&display=block" rel="stylesheet" />

            <div className="landing-page">
                <SiteHeader />

                <main>
                    {/* ==================== HERO ==================== */}
                    <section className="lp-hero lp-hero-gradient">
                        <div className="lp-container" style={{ textAlign: 'center' }}>
                            <h1 className="lp-hero-title">
                                Handwritten answer sheets, <br />
                                <span className="lp-gradient-text">marked against your rubric.</span>
                            </h1>
                            <p className="lp-hero-sub">
                                Handwritten answer sheets marked against the rubric, criterion by criterion, with marks and reasons on the scan. Faculty can change any mark.
                            </p>
                            <FadeIn delay={0.1} className="lp-cta-buttons" style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem', position: 'relative', zIndex: 10 }}>
                                <Link href="https://www.youtube.com/watch?v=k13pAnWj0Tc&list=TLGGtZTxRZOBne8yMjAyMjAyNg" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                                    <button className="lp-btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.875rem 1.5rem', background: 'white' }}>
                                        <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>play_circle</span>
                                        Watch a quick demo video
                                    </button>
                                </Link>
                            </FadeIn>
                            <FadeIn className="lp-dash-wrap" delay={0.2}>
                                <div className="lp-dash-outer">
                                    <img alt="Answer Sheet Evaluation Dashboard Preview" src="/images/landing/dashboard_preview.webp" loading="lazy" />
                                    <div className="lp-float-badge lp-float-left">
                                        <div className="icon-box" style={{ background: 'var(--color-cream-dark)', color: 'var(--primary)' }}>
                                            <span className="material-symbols-outlined" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>edit_note</span>
                                        </div>
                                        <div>
                                            <span className="label-small">Faculty keep the final say</span>
                                            <span className="label-main">Reads scanned handwritten sheets</span>
                                        </div>
                                    </div>
                                    <div className="lp-float-badge lp-float-right">
                                        <div className="icon-box" style={{ background: 'rgba(20, 90, 56, 0.1)', color: 'var(--accent)' }}>
                                            <span className="material-symbols-outlined" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>check_circle</span>
                                        </div>
                                        <div>
                                            <span className="label-small">Per Question</span>
                                            <span className="label-main">Marks and reasons</span>
                                        </div>
                                    </div>
                                    <div className="lp-float-badge lp-float-bottom-left">
                                        <div className="icon-box" style={{ background: 'rgba(239, 246, 255, 1)', color: '#3b82f6' }}>
                                            <span className="material-symbols-outlined" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>bolt</span>
                                        </div>
                                        <div>
                                            <span className="label-small">One PDF per student</span>
                                            <span className="label-main">Uploaded in a batch</span>
                                        </div>
                                    </div>
                                </div>
                                <p style={{
                                    fontSize: '0.65rem',
                                    color: 'var(--slate-content)',
                                    opacity: 0.55,
                                    marginTop: '0.6rem',
                                    textAlign: 'right',
                                    fontWeight: 500,
                                    letterSpacing: '0.01em',
                                    paddingRight: '0.25rem',
                                }}>
                                    * For illustration purposes only. No real student data is shown. All data is encrypted at rest and in transit.
                                </p>
                            </FadeIn>
                        </div>
                    </section>

      <QuickAnswers items={[
        ["Which software can check handwritten answer sheets using AI in India?", "BigChalkBox, from India-based BCBX Innovations Private Limited, checks scanned handwritten answer sheets using AI. It matches each answer to its question and marks it against your rubric, and faculty can change any mark. A free pilot is offered to institutions."],
      ]} />

                    {/* ==================== PROBLEM ==================== */}
                    <section className="lp-problem">
                        <div className="lp-container">
                            <FadeIn>
                                <h2>
                                    Grading descriptive answers takes days of valuable teaching time. <br />
                                    <span className="highlight">BigChalkBox marks each answer against the rubric, so faculty review marks instead of reading from scratch</span>
                                </h2>
                            </FadeIn>
                        </div>
                    </section>



                    {/* ==================== FEATURES ==================== */}
                    <section className="lp-features" id="features">
                        <div className="lp-container">
                            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                                <span className="lp-section-tag">Core Capabilities</span>
                                <h2 className="lp-section-title">Built for Descriptive Exams</h2>
                            </div>
                            <FadeIn className="lp-features-grid" delay={0.2}>
                                {/* Handwriting Intelligence Card */}
                                <div className="lp-card">
                                    <div className="lp-card-icon" style={{ background: 'var(--color-cream-dark)', color: 'var(--primary)' }}>
                                        <span className="material-symbols-outlined" style={{ fontSize: '2rem', fontWeight: 'bold' }}>rate_review</span>
                                    </div>
                                    <h3>Marks and Reasons on the Scan</h3>
                                    <p>Marks and reasons are annotated on the scan, and each student's report includes the marked sheet.</p>
                                    <p style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '0.75rem' }}><em>Illustrative.</em></p>
                                    <div className="lp-blockquote">
                                        <span className="hl">Q3:</span> &quot;Bubble sort compares adjacent elements and swaps them if they are in wrong order...&quot;<br />
                                        <span style={{ color: 'var(--accent)', fontWeight: 700 }}>✓ Concept: 4/4</span> · <span style={{ color: '#eab308', fontWeight: 700 }}>⚠ Complexity: 1/2</span> · <span style={{ fontWeight: 600 }}>Score: 8/10</span>
                                    </div>
                                </div>

                                {/* Custom Rubric Mapping Card */}
                                <div className="lp-card">
                                    <div className="lp-card-icon" style={{ background: 'rgba(20, 90, 56, 0.1)', color: 'var(--accent)' }}>
                                        <span className="material-symbols-outlined" style={{ fontSize: '2rem', fontWeight: 'bold' }}>fact_check</span>
                                    </div>
                                    <h3>Marking against your rubric</h3>
                                    <p>Each answer is marked criterion by criterion; faculty can change any mark, and the first AI mark stays on record.</p>
                                    <ul className="lp-checklist" style={{ marginTop: '1rem' }}>
                                        <li><span className="material-symbols-outlined">check_circle</span> Criterion-Based Scoring</li>
                                    </ul>
                                </div>

                            </FadeIn>
                        </div>
                    </section>

                    {/* ==================== WORKFLOW ==================== */}
                    <section className="lp-workflow" id="workflow">
                        <div className="lp-workflow-bg"></div>
                        <div className="lp-container">
                            <div className="lp-workflow-inner">
                                <FadeIn className="lp-workflow-text">
                                    <span className="lp-section-tag">How It Works</span>
                                    <h2 className="lp-workflow-title">
                                        From Scanned Paper to <br />
                                        <span className="wavy">Marks and Reasons</span> <br />
                                        in Three Steps.
                                    </h2>
                                    <p className="lp-workflow-desc">
                                        Handwritten answer sheets marked against the rubric, criterion by criterion, with marks and reasons on the scan. Faculty can change any mark.
                                    </p>
                                    <div className="lp-steps">
                                        {workflowSteps.map((step, idx) => {
                                            const isActive = activeStep === (idx + 1)
                                            return (
                                                <div
                                                    key={idx}
                                                    className={`lp-step ${isActive ? 'active' : ''}`}
                                                    onClick={() => setActiveStep(idx + 1)}
                                                >
                                                    <div className={`lp-step-num ${isActive ? 'filled' : 'outline'} ${isActive ? 'active' : ''}`}>
                                                        {idx + 1}
                                                    </div>
                                                    <div>
                                                        <h3>{step.title}</h3>
                                                        <p>{step.desc}</p>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                    <Link className="lp-link-arrow" href="/solutions">
                                        See all capabilities <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>arrow_forward</span>
                                    </Link>
                                </FadeIn>
                                <FadeIn className="lp-tablet-wrap" delay={0.2}>
                                    <div className="lp-tablet">
                                        <div className="lp-tablet-screen" style={{ overflow: 'hidden', position: 'relative' }}>
                                            <div id="dases-workflow-video" style={{ width: '100%', height: '100%' }}></div>
                                        </div>
                                    </div>
                                </FadeIn>
                            </div >
                        </div >
                    </section >

                    {/* ==================== CTA ==================== */}
                    < section className="lp-cta" >
                        <FadeIn className="lp-container">
                            <h2>
                                See it on your own papers
                            </h2>
                            <p>
                                Book a demo to see Answer Sheet Evaluation mark your own answer sheets.
                            </p>
                            <div className="lp-cta-buttons">
                                <Link href="/#contact"><button className="lp-btn-primary">Book a Free Demo</button></Link>
                                <Link href="/solutions"><button className="lp-btn-secondary">Explore Solutions</button></Link>
                            </div>
                        </FadeIn>
                    </section >

                    {answer}

                    {/* ==================== FAQ ==================== */}
                    < section className="lp-faq" id="faq" >
                        <div className="lp-faq-blob"></div>
                        <FadeIn className="lp-container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                            <h2 className="lp-faq-title" style={{ textAlign: 'center' }}>Frequently Asked Questions</h2>
                            <p className="lp-faq-subtitle" style={{ textAlign: 'center' }}>Everything you need to know about the Answer Sheet Evaluation module, from marking to data security.</p>

                            <div className="lp-faq-list" style={{ textAlign: 'left', width: '100%' }}>
                                {faqData.map((faq, idx) => {
                                    const isOpen = openFaq === idx
                                    return isOpen ? (
                                        <div key={idx} className="lp-faq-open">
                                            <div className="q-row" onClick={() => setOpenFaq(null)} style={{ cursor: 'pointer' }}>
                                                <span>{faq.question}</span>
                                                <button className="lp-faq-close-btn">
                                                    <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: 'white' }}>close</span>
                                                </button>
                                            </div>
                                            <p dangerouslySetInnerHTML={{ __html: faq.answer }}></p>
                                        </div>
                                    ) : (
                                        <div key={idx} className="lp-faq-item" onClick={() => setOpenFaq(idx)}>
                                            <span>{faq.question}</span>
                                            <span className="material-symbols-outlined">add</span>
                                            <p hidden dangerouslySetInnerHTML={{ __html: faq.answer }}></p>
                                        </div>
                                    )
                                })}
                            </div>
                            <p className="lp-faq-subtitle" style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                                Reports include CO and CO-PO mapping built from your own outcomes and matrix. See a <Link href="/blog/co-po-attainment-calculation">worked example of CO-PO attainment calculation</Link>.
                            </p>
                            <p className="lp-faq-subtitle" style={{ textAlign: 'center', marginTop: '0.75rem' }}>
                                New to rubric-based marking? Read <Link href="/blog/what-is-a-rubric-in-ai">what a rubric in AI is</Link>, <Link href="/blog/how-does-ai-exam-grading-work">how AI exam grading works, step by step</Link>, and <Link href="/blog/how-to-evaluate-or-question-exams">how to evaluate OR choice questions</Link>.
                            </p>
                        </FadeIn>
                    </section >

                    
                    {/* ==================== CONTACT / PILOT FORM ==================== */}
                    <BookDemoForm />
                </main >

                <SiteFooter />
            </div >
        </>
    )
}
