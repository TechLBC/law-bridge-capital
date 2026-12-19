
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

const categories = [
  "All Questions",
  "Funding",
  "Fees",
  "Case Evaluation",
  "Confidentiality",
];

const faqs = [
  {
    category: "Funding",
    question:
      "What distinguishes Law Bridge Capital from other litigation funding platforms?",
    answer:
      "Law Bridge Capital follows an institutional approach to legal process funding, considering legal merit, commercial viability and disciplined capital allocation. Each matter undergoes structured underwriting, downside-risk modelling and enforceability review. The objective is to align the interests of the claimant, legal counsel and capital provider.",
  },
  {
    category: "Funding",
    question:
      "Does Law Bridge Capital provide legal advice or act as my lawyer?",
    answer:
      "No. Law Bridge Capital does not provide legal advice or representation and does not act as an advocate or law firm. Legal strategy, pleadings and representation remain the responsibility of the claimant and their appointed legal counsel.",
  },
  {
    category: "Funding",
    question:
      "Will Law Bridge Capital control or interfere with my case strategy?",
    answer:
      "Strategic, procedural and tactical control remains with the claimant and their legal counsel. Law Bridge Capital may exercise contractual monitoring rights to protect deployed capital and maintain transparency, as provided in the applicable agreement.",
  },
  {
    category: "Case Evaluation",
    question:
      "What types of matters does Law Bridge Capital consider for funding?",
    answer:
      "Law Bridge Capital considers commercial disputes, contractual claims, arbitration, recovery actions and other enforceable monetary claims that meet its internal legal, financial and risk thresholds.",
  },
  {
    category: "Fees",
    question:
      "Why does Law Bridge Capital charge an underwriting or evaluation fee?",
    answer:
      "The underwriting fee covers professional time, legal scrutiny, financial modelling, document review and risk assessment. This process is intended to identify matters that are legally and commercially viable before they proceed further.",
  },
  {
    category: "Fees",
    question:
      "Is the underwriting fee refundable if funding is declined?",
    answer:
      "No. The underwriting fee is non-refundable, regardless of the funding outcome. The fee covers the evaluation work undertaken and is not contingent on approval of a funding proposal.",
    link: {
      href: "/refund-policy",
      label: "Read the Refund Policy",
    },
  },
  {
    category: "Funding",
    question:
      "Does payment of the underwriting fee guarantee funding?",
    answer:
      "No. Payment of the underwriting fee does not assure, promise or entitle the applicant to funding. Funding remains subject to the internal investment committee's decision, applicable approvals and definitive agreements.",
  },
  {
    category: "Case Evaluation",
    question:
      "Why is underwriting important for claimants?",
    answer:
      "Underwriting provides an objective third-party assessment of a claim's legal strength, enforceability, expected timelines and recovery prospects. It helps claimants make informed decisions and assess whether pursuing a matter is commercially viable.",
  },
  {
    category: "Confidentiality",
    question:
      "Will my information and documents remain confidential?",
    answer:
      "Information and documents are handled under confidentiality and data-protection safeguards, subject to applicable law and contractual obligations. Information may be disclosed in circumstances permitted by the applicable policy, law or agreement.",
    link: {
      href: "/privacy-policy",
      label: "Read the Privacy Policy",
    },
  },
  {
    category: "Confidentiality",
    question:
      "Are communications with Law Bridge Capital legally privileged?",
    answer:
      "Confidentiality and legal privilege are distinct concepts. Confidentiality may be maintained through contractual obligations, but whether a communication is legally privileged depends on applicable law, the nature of the communication and the involvement of legal counsel.",
  },
  {
    category: "Case Evaluation",
    question:
      "What happens if my case is rejected after evaluation?",
    answer:
      "If a matter is declined, funding is not provided and the engagement concludes at the evaluation stage. The decision reflects Law Bridge Capital's internal risk and viability criteria and is not necessarily a judgement about the claimant's integrity.",
  },
  {
    category: "Case Evaluation",
    question:
      "Can I approach Law Bridge Capital if my case is already ongoing?",
    answer:
      "Yes. Ongoing matters may be considered depending on the stage of proceedings, procedural posture, availability of documentation and commercial feasibility. Consideration does not guarantee approval.",
  },
  {
    category: "Funding",
    question:
      "Does Law Bridge Capital guarantee recovery or success?",
    answer:
      "No. Law Bridge Capital does not guarantee the success of a case, recovery of a particular amount or the timeline of any outcome. Litigation, arbitration and recovery proceedings involve uncertainty.",
  },
  {
    category: "Funding",
    question:
      "Will Law Bridge Capital fund all litigation expenses?",
    answer:
      "The scope of funding, its limits and the expenses covered are determined on a case-by-case basis. The applicable coverage is subject to internal approvals and the terms set out in the definitive funding agreement.",
  },
  {
    category: "Case Evaluation",
    question:
      "How can I initiate an evaluation?",
    answer:
      "You can contact Law Bridge Capital through its website to request a preliminary evaluation. Relevant information and documents may be required to assess the matter. Submitting an enquiry does not guarantee that the matter will qualify for underwriting or receive funding.",
    link: {
      href: "/contact-us",
      label: "Submit an enquiry",
    },
  },
];

export default function FAQsPage() {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return faqs
      .map((faq, index) => ({ ...faq, index }))
      .filter((faq) => {
        const matchesCategory =
          activeCategory === "All Questions" ||
          faq.category === activeCategory;

        const matchesSearch =
          !query ||
          faq.question.toLowerCase().includes(query) ||
          faq.answer.toLowerCase().includes(query) ||
          faq.category.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
      });
  }, [activeCategory, searchQuery]);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            HOW CAN WE HELP?
          </div>

          <h1 className={styles.heroTitle}>
            Frequently asked <em>questions.</em>
          </h1>

          <p className={styles.heroDescription}>
            Answers about legal process funding, case evaluation, fees,
            confidentiality and working with Law Bridge Capital.
          </p>

          <div className={styles.heroMeta}>
            <span>LAW BRIDGE CAPITAL</span>
            <span className={styles.metaDivider} />
            <span>HELP &amp; INFORMATION</span>
          </div>
        </div>

        <div className={styles.heroDecoration} aria-hidden="true">
          <span className={styles.decorationCircle} />
          <span className={styles.decorationLine} />
          <span className={styles.decorationLabel}>LBC / FAQ</span>
        </div>
      </section>

      <section className={styles.faqSection}>
        <div className={styles.faqContainer}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionEyebrow}>
              YOUR QUESTIONS, ANSWERED
            </span>
            <h2>
              Understand the <em>process.</em>
            </h2>
            <p>
              Search the FAQs or choose a category to find relevant
              information.
            </p>
          </div>

          <div className={styles.searchWrap}>
            <span className={styles.searchIcon} aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
            </span>

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setOpenFaq(null);
              }}
              placeholder="Search questions..."
              aria-label="Search frequently asked questions"
              className={styles.searchInput}
            />

            {searchQuery && (
              <button
                type="button"
                className={styles.clearSearch}
                onClick={() => {
                  setSearchQuery("");
                  setOpenFaq(null);
                }}
              >
                Clear
              </button>
            )}
          </div>

          <div
            className={styles.categoryList}
            aria-label="Filter FAQs by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setOpenFaq(null);
                }}
                className={`${styles.categoryButton} ${
                  activeCategory === category ? styles.categoryActive : ""
                }`}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className={styles.resultsMeta} aria-live="polite">
            <span>
              {filteredFaqs.length}{" "}
              {filteredFaqs.length === 1 ? "QUESTION" : "QUESTIONS"}
            </span>
            <span className={styles.resultsLine} />
            <span>{activeCategory.toUpperCase()}</span>
          </div>

          <div className={styles.faqList}>
            {filteredFaqs.map((faq) => {
              const isOpen = openFaq === faq.index;
              const answerId = `faq-answer-${faq.index}`;
              const questionId = `faq-question-${faq.index}`;

              return (
                <article
                  key={faq.question}
                  className={`${styles.faqItem} ${
                    isOpen ? styles.faqItemOpen : ""
                  }`}
                >
                  <h3 className={styles.questionHeading}>
                    <button
                      id={questionId}
                      type="button"
                      className={styles.questionButton}
                      onClick={() =>
                        setOpenFaq(isOpen ? null : faq.index)
                      }
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                    >
                      <span className={styles.questionNumber}>
                        {String(faq.index + 1).padStart(2, "0")}
                      </span>

                      <span className={styles.questionText}>
                        {faq.question}
                      </span>

                      <span className={styles.expandIcon} aria-hidden="true">
                        <span />
                        <span />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      className={styles.answer}
                    >
                      <div className={styles.answerInner}>
                        <span className={styles.answerCategory}>
                          {faq.category}
                        </span>

                        <p>{faq.answer}</p>

                        {faq.link && (
                          <Link
                            href={faq.link.href}
                            className={styles.answerLink}
                          >
                            {faq.link.label} <span>↗</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {filteredFaqs.length === 0 && (
            <div className={styles.emptyState}>
              <span className={styles.emptyMark}>?</span>
              <h3>No matching questions</h3>
              <p>
                Try another search term or choose a different category.
              </p>
              <button
                type="button"
                className={styles.resetButton}
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All Questions");
                  setOpenFaq(null);
                }}
              >
                Show all questions
              </button>
            </div>
          )}

          <p className={styles.disclaimer}>
            These FAQs provide general information about Law Bridge
            Capital&apos;s services and evaluation process. Funding remains
            subject to applicable assessments, approvals and definitive
            agreements.
          </p>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.contactInner}>
          <div className={styles.contactCopy}>
            <span className={styles.contactEyebrow}>
              HAVE A CASE TO DISCUSS?
            </span>
            <h2>
              Start with an <em>enquiry.</em>
            </h2>
            <p>
              Share the general details of your matter so the team can
              consider the appropriate next steps.
            </p>
          </div>

          <Link href="/request-evaluation" className={styles.contactButton}>
            Submit an Enquiry <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
