
"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styles from "./page.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

const opportunities = [
  ["01", "Commercial recovery", "Unpaid invoices, trade receivables and contractual claims."],
  ["02", "Litigation & arbitration", "Eligible commercial and civil disputes."],
  ["03", "Award enforcement", "Judgments, decrees and arbitral award enforcement."],
  ["04", "Insolvency & NCLT", "Qualifying insolvency-related recovery matters."],
  ["05", "Cross-border claims", "International claims with identifiable enforcement routes."],
  ["06", "Structured settlements", "Suitable negotiated settlement and recovery initiatives."],
];

const benefits = [
  "Non-recourse structure, subject to executed funding agreement",
  "No EMI or fixed periodic repayment",
  "Commercial return linked to actual recovery",
  "Independent legal, financial and recovery assessment",
  "Strategy aligned with the claimant's recovery outcome",
];

const stages = [
  {
    number: "01",
    title: "Legal merit",
    subtitle: "Can the claim be established?",
    description:
      "Review of the cause of action, limitation considerations, contractual rights and documentary evidence.",
    checks: [
      "Cause of action",
      "Contractual rights",
      "Evidence strength",
      "Limitation considerations",
    ],
  },
  {
    number: "02",
    title: "Recovery economics",
    subtitle: "Does the opportunity make commercial sense?",
    description:
      "Assessment of claim value, likely expenditure, expected duration and risk-adjusted recovery potential.",
    checks: [
      "Claim value",
      "Expected legal costs",
      "Likely duration",
      "Recovery economics",
    ],
  },
  {
    number: "03",
    title: "Counterparty",
    subtitle: "Is there a realistic recovery route?",
    description:
      "Consideration of financial capacity, operational status, asset visibility and insolvency indicators.",
    checks: [
      "Financial capacity",
      "Operational status",
      "Asset visibility",
      "Insolvency indicators",
    ],
  },
  {
    number: "04",
    title: "Execution strategy",
    subtitle: "How could recovery be achieved?",
    description:
      "Review of the relevant forum, settlement leverage, enforcement complexity and realistic timelines.",
    checks: [
      "Forum and procedure",
      "Settlement leverage",
      "Enforcement route",
      "Recovery timelines",
    ],
  },
];

const applications = [
  "Outstanding invoices and trade receivables",
  "Domestic or international arbitration",
  "Commercial and civil recovery disputes",
  "Execution of judgments and awards",
  "Eligible insolvency-led recoveries",
  "Cross-border claims with identifiable enforcement routes",
];

const deliverables = [
  ["01", "Preliminary eligibility decision", "Initial view on whether the matter may fit our funding parameters."],
  ["02", "Detailed underwriting assessment", "Structured review of merits, recovery prospects and commercial risks."],
  ["03", "Commercial proposal", "A risk-calibrated proposal tailored to the matter."],
  ["04", "Recovery roadmap", "A coordinated case-management and enforcement framework."],
];

const faqs = [
  {
    question: "Is Legal Process Funding a loan?",
    answer:
      "The proposed arrangement is intended to be structured around the legal matter and its recovery outcome rather than conventional fixed EMIs. Its precise legal and commercial character will be set out in the definitive funding agreement.",
  },
  {
    question: "When is the funder's return payable?",
    answer:
      "The commercial return is generally linked to actual recovery. The payment trigger, calculation basis and conditions will be specified in the executed agreement.",
  },
  {
    question: "Is every claim eligible?",
    answer:
      "No. Each matter is assessed individually based on legal merits, documentation, counterparty capacity, enforcement prospects, expected costs and recovery economics. An enquiry does not guarantee funding.",
  },
  {
    question: "Is there a due diligence fee?",
    answer:
      "A detailed underwriting fee may typically range from 0% to 1%, depending on the matter. Any applicable fee and its terms will be communicated before detailed assessment.",
  },
  {
    question: "Does Law Bridge Capital provide legal representation?",
    answer:
      "Law Bridge Capital evaluates funding opportunities and may coordinate with stakeholders. Legal representation and conduct of proceedings remain with appropriately appointed legal professionals unless expressly agreed otherwise.",
  },
];

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export default function LegalProcessFundingPage() {
  const [activeStage, setActiveStage] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const stage = stages[activeStage];

  return (
    <main className={styles.page}>
      {/* 01 — HERO */}
      <section className={`${styles.screen} ${styles.hero}`}>
        <div className={styles.heroImage} aria-hidden="true" />
        <div className={styles.heroOverlay} aria-hidden="true" />

        <div className={styles.heroContent}>
          <Reveal>
            <span className={styles.lightEyebrow}>
              <i /> CAPITAL FOR QUALIFIED COMMERCIAL CLAIMS
            </span>
            <h1>
              Legal Process
              <br />
              <em>Funding.</em>
            </h1>
            <p className={styles.heroLead}>
              Pursue a meritorious claim without allowing legal spend to
              constrain working capital.
            </p>
            <p className={styles.heroText}>
              Law Bridge Capital evaluates and funds eligible litigation,
              arbitration, insolvency, enforcement and commercial recovery
              matters through a disciplined, risk-led process.
            </p>
            <div className={styles.heroActions}>
              <Link href="/contact" className={styles.buttonLight}>
                Request a preliminary evaluation <span>↗</span>
              </Link>
              <a href="#opportunities" className={styles.heroSecondary}>
                Explore our approach <span>↓</span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className={styles.heroAside}>
          <span>OUR APPROACH</span>
          <strong>Evidence-led.</strong>
          <strong>Risk-assessed.</strong>
          <strong>Recovery-focused.</strong>
        </div>

        <div className={styles.heroFooter}>
          <span>LAW BRIDGE CAPITAL</span>
          <span>LEGAL PROCESS FUNDING</span>
          <span>01 / 06</span>
        </div>
      </section>

      {/* 02 — OPPORTUNITIES */}
      <section
        className={`${styles.screen} ${styles.opportunities}`}
        id="opportunities"
      >
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrow}>01 / FUNDING OPPORTUNITIES</span>
            <h2>
              Capital for the <em>claims that matter.</em>
            </h2>
          </div>
          <p>
            Funding consideration for commercial legal matters where a
            disciplined structure may help pursue legitimate recovery
            opportunities.
          </p>
        </div>

        <div className={styles.opportunityGrid}>
          {opportunities.map(([number, title, description], index) => (
            <Reveal className={styles.opportunityCard} key={number} delay={index * 0.04}>
              <span className={styles.number}>{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <span className={styles.cardArrow}>↗</span>
            </Reveal>
          ))}
        </div>

        <div className={styles.sectionFoot}>
          <span>MATTERS ARE SUBJECT TO INDIVIDUAL ASSESSMENT</span>
          <span>02 / 06</span>
        </div>
      </section>

      {/* 03 — WHY FUNDING */}
      <section className={`${styles.screen} ${styles.why}`}>
        <div className={styles.whyImage}>
          <div className={styles.whyImageCaption}>
            <span>THE COMMERCIAL PERSPECTIVE</span>
            <strong>A claim is more than a legal proceeding.</strong>
          </div>
        </div>

        <div className={styles.whyContent}>
          <span className={styles.eyebrow}>02 / WHY FUNDING MATTERS</span>
          <h2>
            A strong claim should not become a <em>liquidity problem.</em>
          </h2>
          <p className={styles.whyLead}>
            Legal costs, delayed outcomes and enforcement uncertainty can
            discourage businesses from pursuing valid recoveries.
          </p>
          <p className={styles.bodyText}>
            We evaluate a claim as a commercial asset. Where approved, a
            tailored funding arrangement may support the legal process without
            conventional fixed EMI obligations.
          </p>

          <div className={styles.benefitGrid}>
            {benefits.map((benefit, index) => (
              <Reveal className={styles.benefit} key={benefit} delay={index * 0.035}>
                <span>✓</span>
                <p>{benefit}</p>
              </Reveal>
            ))}
          </div>

          <div className={styles.whyNote}>
            Funding remains subject to due diligence and an executed agreement.
          </div>
        </div>
        <div className={styles.sectionFoot}>
          <span>LIQUIDITY WITHOUT CONVENTIONAL EMI STRUCTURES</span>
          <span>03 / 06</span>
        </div>
      </section>

      {/* 04 — FRAMEWORK */}
      <section
        className={`${styles.screen} ${styles.framework}`}
        id="funding-framework"
      >
        <div className={styles.frameworkHead}>
          <span className={styles.eyebrow}>03 / OUR UNDERWRITING FRAMEWORK</span>
          <h2>
            Every funding decision begins with <em>evidence.</em>
          </h2>
          <p>
            Claim value alone does not determine eligibility. We assess legal
            merits, documentary records, counterparty capacity, enforcement
            pathways and recovery economics.
          </p>
        </div>

        <div className={styles.frameworkPanel}>
          <div className={styles.stageTabs} role="tablist" aria-label="Underwriting stages">
            {stages.map((item, index) => (
              <button
                key={item.number}
                type="button"
                role="tab"
                aria-selected={activeStage === index}
                aria-controls="underwriting-detail"
                onClick={() => setActiveStage(index)}
                className={
                  activeStage === index
                    ? styles.stageTabActive
                    : styles.stageTab
                }
              >
                <span>{item.number}</span>
                <strong>{item.title}</strong>
                <i>{activeStage === index ? "−" : "+"}</i>
              </button>
            ))}
          </div>

          <div className={styles.stageDetail} id="underwriting-detail" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <span className={styles.detailKicker}>
                  ASSESSMENT STAGE {stage.number}
                </span>
                <h3>{stage.subtitle}</h3>
                <p>{stage.description}</p>
                <div className={styles.checkGrid}>
                  {stage.checks.map((check) => (
                    <span key={check}>
                      <i>+</i> {check}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className={styles.detailFooter}>
              <span>DISCIPLINED UNDERWRITING</span>
              <span>{stage.number} / 04</span>
            </div>
          </div>
        </div>

        <div className={styles.frameworkBottom}>
          <span>FOUR DIMENSIONS. ONE RISK-LED DECISION.</span>
          <span>04 / 06</span>
        </div>
      </section>

      {/* 05 — COMMERCIALS AND DELIVERABLES */}
      <section className={`${styles.screen} ${styles.commercial}`}>
        <div className={styles.commercialTop}>
          <div className={styles.commercialIntro}>
            <span className={styles.lightEyebrow}>04 / COMMERCIAL STRUCTURE</span>
            <h2>
              Transparent, <em>performance-led economics.</em>
            </h2>
            <p>
              Each proposal is tailored to legal strength, likely duration,
              recovery pathway and enforcement exposure.
            </p>
          </div>

          <div className={styles.rates}>
            <article className={styles.rateCard}>
              <span>TYPICAL SUCCESS-BASED RETURN</span>
              <strong>15–30<small>%</small></strong>
              <p>Generally calculated against actual recovery, subject to definitive terms.</p>
            </article>
            <article className={styles.rateCard}>
              <span>TYPICAL UNDERWRITING FEE</span>
              <strong>0–1<small>%</small></strong>
              <p>May apply after preliminary eligibility for detailed assessment.</p>
            </article>
          </div>
        </div>

        <div className={styles.commercialBottom}>
          <div className={styles.deliverableHeading}>
            <span className={styles.lightEyebrow}>THE ENGAGEMENT</span>
            <h3>
              Actionable intelligence.
              <br />
              <em>Practical recommendations.</em>
            </h3>
          </div>
          <div className={styles.deliverableGrid}>
            {deliverables.map(([number, title, description]) => (
              <article className={styles.deliverable} key={number}>
                <span>{number}</span>
                <h4>{title}</h4>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.commercialFoot}>
          <span>
            INDICATIVE RANGES ONLY. ACTUAL TERMS ARE MATTER-SPECIFIC.
          </span>
          <span>05 / 06</span>
        </div>
      </section>

      {/* 06 — APPLICATIONS, FAQ AND CTA */}
      <section className={`${styles.screen} ${styles.closing}`}>
        <div className={styles.closingTop}>
          <div className={styles.applicationContent}>
            <span className={styles.eyebrow}>05 / IDEAL APPLICATIONS</span>
            <h2>
              Where recovery meets <em>opportunity.</em>
            </h2>
            <div className={styles.applicationGrid}>
              {applications.map((application, index) => (
                <div className={styles.applicationItem} key={application}>
                  <span>0{index + 1}</span>
                  <p>{application}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.faqContent}>
            <span className={styles.eyebrow}>QUESTIONS & CLARITY</span>
            <h3>Frequently asked questions</h3>
            <div className={styles.faqList}>
              {faqs.map((faq, index) => (
                <div className={styles.faqItem} key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={openFaq === index}
                    onClick={() =>
                      setOpenFaq(openFaq === index ? null : index)
                    }
                  >
                    {faq.question}
                    <span>{openFaq === index ? "−" : "+"}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === index && (
                      <motion.div
                        className={styles.faqAnswer}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
            <Link href="/faqs" className={styles.allFaqs}>
              Read FAQs for Legal Process Funding ↗
            </Link>
          </div>
        </div>

        <div className={styles.advocateStrip}>
          <div>
            <span>FOR ADVOCATES</span>
            <strong>Introducing a client matter? Explore funding for advocates.</strong>
          </div>
          <Link href="/contact">Discuss a client matter ↗</Link>
        </div>

        <div className={styles.finalCta}>
          <div>
            <span className={styles.lightEyebrow}>LAW BRIDGE CAPITAL</span>
            <h2>
              Your next decision starts <em>here.</em>
            </h2>
            <p>
              Pursue a meritorious claim without allowing legal spend to
              constrain working capital.
            </p>
          </div>
          <Link href="/contact" className={styles.buttonLight}>
            Request a preliminary evaluation <span>↗</span>
          </Link>
        </div>

        <div className={styles.closingFoot}>
          <span>ALL MATTERS SUBJECT TO INDIVIDUAL ASSESSMENT AND APPROVAL.</span>
          <span>06 / 06</span>
        </div>
      </section>
    </main>
  );
}
