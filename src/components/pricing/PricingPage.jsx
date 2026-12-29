'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import SiteHeader from '../shared/SiteHeader'
import SiteFooter from '../shared/SiteFooter'
import './PricingPage.css'
import QuickAnswers from '../shared/QuickAnswers'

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

const packages = [
    {
        name: 'Question Paper Moderation',
        desc: 'Question paper moderation.',
        volume: '₹400',
        volumeLabel: '+ GST / paper',
        cta: 'Book a Demo',
        ctaStyle: 'default',
        label: 'Features',
        features: [
            { name: 'Book a demo to see it on your own papers', included: true },
        ],
    },
    {
        name: 'Question Paper Generation',
        desc: 'Create question papers from a syllabus and a blueprint.',
        volume: '₹400',
        volumeLabel: '+ GST / paper',
        cta: 'Book a Demo',
        ctaStyle: 'primary',
        featured: true,
        label: 'Features',
        features: [
            { name: 'Generated from your syllabus and blueprint', included: true },
            { name: "Configurable by difficulty and Bloom's level", included: true },
            { name: 'Printable paper with marks and the course outcome where mapped', included: true },
        ],
    },
    {
        name: 'Evaluation Module',
        desc: 'Evaluation of scanned handwritten answer sheets against the rubric.',
        volume: 'Custom',
        volumeLabel: 'pricing',
        cta: 'Contact Us',
        ctaStyle: 'default',
        label: 'Features',
        features: [
            { name: 'Faculty upload student scripts for AI evaluation', included: true },
            { name: 'Marks and reasons annotated on the scan', included: true },
        ],
    },
]

const faqData = [
    {
        question: 'How is the Answer Sheet Evaluation priced?',
        answer: 'Pricing is based on your chosen package and institution size. Contact us for a custom quote — we\'ll tailor it to your volume and requirements.',
    },
    {
        question: 'Can we see it on our own papers?',
        answer: 'Yes. Book a demo and we will show it on your question paper and answer sheets.',
    },
    {
        question: 'Do you offer institutional discounts?',
        answer: 'Contact us for institutional pricing.',
    },
]

export default function PricingPage() {
    const [openFaq, setOpenFaq] = useState(null)

    return (
        <>
            <div className="pricing-page">
                <SiteHeader />

                <main>
                    {/* ==================== HERO ==================== */}
                    <section className="pp-hero">
                        <div className="pp-container">
                            <div>
                                <span className="pp-badge">AI Assessment Suite</span>
                                <h1 className="pp-hero-title">
                                    Simple, modular <span className="accent">pricing.</span>
                                </h1>
                                <p className="pp-hero-sub">
                                    Only pay for the products you need. No complicated tiers.
                                </p>
                            </div>
                        </div>
                    </section>

      <QuickAnswers items={[
        ["What is the price of exam checking software for universities in India?", "BigChalkBox prices answer sheet evaluation in INR by package and institution size, with a custom quote on request. Question paper generation and moderation are each listed at ₹400 + GST per paper. A free pilot is offered to institutions."],
      ]} />

                    {/* ==================== PRICING PRODUCTS (MINIMALIST) ==================== */}
                    <section className="pp-container">
                        <div className="pp-products-wrapper">
                            {packages.map((pkg, idx) => (
                                <FadeIn key={idx} delay={idx * 0.1}>
                                    <div className="pp-product-section">
                                        <div className="pp-product-left">
                                            <h2 className="pp-product-name">{pkg.name}</h2>
                                            <p className="pp-product-desc">{pkg.desc}</p>
                                            <Link href="/#contact">
                                                <button className={`pp-product-cta ${pkg.ctaStyle}`}>
                                                    {pkg.cta} <span className="material-symbols-outlined">arrow_forward</span>
                                                </button>
                                            </Link>
                                        </div>
                                        
                                        <div className="pp-product-right">
                                            <div className="pp-product-price">
                                                <span className="amount">{pkg.volume}</span>
                                                <span className="period">{pkg.volumeLabel}</span>
                                            </div>
                                            
                                            <ul className="pp-product-features">
                                                {pkg.features.map((feature, i) => (
                                                    <li key={i}>
                                                        <span className="material-symbols-outlined check">check</span>
                                                        {feature.name}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </section>


                    {/* ==================== FAQ ==================== */}
                    <section className="pp-faq">
                        <div className="pp-container">
                            <FadeIn>
                                <h2 className="pp-faq-title">Pricing Questions</h2>
                                <div className="pp-faq-list">
                                    {faqData.map((faq, idx) => (
                                        <div
                                            className={`pp-faq-item ${openFaq === idx ? 'open' : ''}`}
                                            key={idx}
                                            onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                        >
                                            <h3>
                                                {faq.question}
                                                <span className="material-symbols-outlined">expand_more</span>
                                            </h3>
                                            <div className="pp-faq-answer">
                                                <p>{faq.answer}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </FadeIn>
                        </div>
                    </section>
                </main>

                <SiteFooter />
            </div>
        </>
    )
}
