import { useState } from 'react';
import styles from './FAQSection.module.css';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

const faqs = [
  {
    question: "What types of answers can BigChalkBox evaluate?",
    answer: "BigChalkBox is designed for long-form, descriptive answers. It reads scanned handwritten sheets and marks each answer against the rubric, criterion by criterion."
  },
  {
    question: "Can educators review and adjust scores?",
    answer: "Yes. Faculty can change any mark, the first AI mark stays on record, and the audit log records every change."
  },
  {
    question: "How does BigChalkBox ensure fairness and consistency?",
    answer: "Every answer is marked against the same rubric, criterion by criterion, and the marks and reasons are shown on the scan for faculty to check."
  },
  {
    question: "Is BigChalkBox suitable for large student cohorts?",
    answer: "Sheets are scanned, one PDF per student, and uploaded in a batch."
  },
  {
    question: "What reports or outputs do students receive?",
    answer: "Students see their own report, which includes the marked sheet with marks and reasons."
  }
];


  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <div className={styles.container} id='faqs'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className={styles.contentWrapper}>
        {/* Decorative leaf - left */}
        <div className={styles.leafLeft}>
          <svg viewBox="0 0 100 200" className={styles.leafSvg}>
            <path
              d="M 50 0 Q 20 50 30 100 Q 35 150 50 200 Q 40 150 35 100 Q 30 50 50 0"
              fill="#216a3b"
            />
            <path
              d="M 50 0 Q 80 50 70 100 Q 65 150 50 200 Q 60 150 65 100 Q 70 50 50 0"
              fill="#216a3b"
            />
          </svg>
        </div>

        {/* Decorative leaf - right */}
        <div className={styles.leafRight}>
          <svg viewBox="0 0 100 200" className={styles.leafSvg}>
            <path
              d="M 50 200 Q 20 150 30 100 Q 35 50 50 0 Q 40 50 35 100 Q 30 150 50 200"
              fill="#216a3b"
            />
            <path
              d="M 50 200 Q 80 150 70 100 Q 65 50 50 0 Q 60 50 65 100 Q 70 150 50 200"
              fill="#216a3b"
            />
          </svg>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {/* Header */}
          <div className={styles.header}>
            <p className={styles.subtitle}>FAQs</p>
            <h2 className={styles.title}>
              <span className={styles.titlePrimary}>Got any questions?</span>
              <br />
              <span className={styles.titlePrimary}>We have </span>
              <span className={styles.titleAccent}>got answers</span>
            </h2>
            <p className={styles.description}>
              Find quick and clear answers to the most common questions about BigChalkBox
              <br />
              all in one place.
            </p>
          </div>

          {/* FAQ Items */}
          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <div key={index} className={styles.faqItem}>
                <button
                  onClick={() => toggleFAQ(index)}
                  className={styles.faqButton}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className={styles.faqQuestion}>{faq.question}</span>
                  <span 
                    className={styles.faqIcon}
                    style={{ transform: openIndex === index ? 'rotate(45deg)' : 'rotate(0deg)' }}
                  >
                    +
                  </span>
                </button>
                <div
                  id={`faq-answer-${index}`}
                  className={styles.faqAnswer}
                  hidden={openIndex !== index}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}