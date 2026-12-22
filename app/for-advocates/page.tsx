
"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Scale,
  BriefcaseBusiness,
  Globe2,
  FileCheck2,
  ShieldCheck,
  Handshake,
  ClipboardCheck,
  Landmark,
  UserRoundCheck,
  FileText,
  CheckCircle2,
  Phone,
  Gavel,
  Building2,
  Search,
  Banknote,
  CircleDollarSign,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

import styles from "./page.module.css";

const matters = [
  {
    number: "01",
    icon: BriefcaseBusiness,
    title: "Commercial Litigation & Recovery",
    description:
      "Funding consideration for eligible commercial disputes, contractual claims and recovery proceedings.",
  },
  {
    number: "02",
    icon: Scale,
    title: "Domestic & Cross-Border Arbitration",
    description:
      "Support for suitable arbitration matters across domestic and international forums.",
  },
  {
    number: "03",
    icon: FileCheck2,
    title: "Decree & Award Enforcement",
    description:
      "Funding consideration for eligible enforcement proceedings involving decrees and arbitral awards.",
  },
  {
    number: "04",
    icon: Handshake,
    title: "Structured Commercial Settlements",
    description:
      "Assessment of suitable commercial settlement matters where agreed costs require funding support.",
  },
];

const principles = [
  {
    icon: UserRoundCheck,
    title: "Client consent",
    description: "Consent is obtained before a matter is introduced.",
  },
  {
    icon: Search,
    title: "Independent underwriting",
    description: "Every matter receives its own eligibility assessment.",
  },
  {
    icon: FileText,
    title: "Written terms",
    description: "Funding scope and commercial terms are agreed in writing.",
  },
  {
    icon: ShieldCheck,
    title: "Independent counsel",
    description: "The client retains their chosen legal representation.",
  },
];

const steps = [
  {
    number: "01",
    title: "Introduce the matter",
    short: "Share a brief, non-privileged summary.",
    icon: FileText,
    description:
      "With your client's consent, share a brief, non-privileged summary covering the claim value, forum or jurisdiction, current stage and estimated funding requirement.",
    checklist: [
      "Claim value and nature of dispute",
      "Forum or jurisdiction",
      "Current stage of proceedings",
      "Estimated funding requirement",
    ],
    note: "Please do not share privileged or confidential documents at the initial enquiry stage.",
  },
  {
    number: "02",
    title: "Assess funding eligibility",
    short: "Preliminary review and underwriting.",
    icon: ClipboardCheck,
    description:
      "We review the matter at a preliminary level. If it qualifies, we agree the scope and any applicable fee for detailed underwriting with the client. The review covers merits, evidence, budget and recovery prospects.",
    checklist: [
      "Preliminary eligibility review",
      "Merits and available evidence",
      "Estimated legal and case budget",
      "Recovery prospects",
    ],
    note: "A preliminary enquiry does not constitute funding approval or a commitment to provide funding.",
  },
  {
    number: "03",
    title: "Agree the funding terms",
    short: "Document the scope and commercial terms.",
    icon: FileCheck2,
    description:
      "If approved, Law Bridge Capital enters into a funding agreement with the client. It sets out which costs are covered, how they are funded and the commercial return payable from realised proceeds.",
    checklist: [
      "Approved costs and funding scope",
      "Funding disbursement arrangements",
      "Commercial return provisions",
      "Signed funding agreement",
    ],
    note: "The applicable terms are matter-specific and are recorded in the signed agreement.",
  },
  {
    number: "04",
    title: "Continue the legal mandate",
    short: "Counsel continues to lead the legal work.",
    icon: Gavel,
    description:
      "The client retains their chosen counsel. Counsel continues to advise and represent the client independently under their existing or separately agreed engagement.",
    checklist: [
      "Client retains chosen counsel",
      "Counsel continues legal representation",
      "Independent professional judgment",
      "Legal mandate remains with counsel",
    ],
    note: "The funding arrangement does not replace the advocate-client relationship.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export default function ForAdvocatesPage() {
  const [activeStep, setActiveStep] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = steps[activeStep];

  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: "easeOut" as const };

  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBackground} />
        <div className={styles.heroOverlay} />

        <div className={styles.heroContainer}>
          <motion.div
            className={styles.heroContent}
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              FOR ADVOCATES & LAW FIRMS
            </div>

            <h1>
              Client Case Funding
              <span>for Advocates.</span>
            </h1>

            <p className={styles.heroDescription}>
              When a client has a viable claim and legal costs are holding
              them back, bring the matter to us for funding consideration.
            </p>

            <p className={styles.heroSupporting}>
              Law Bridge Capital can fund agreed legal and case-related costs
              for eligible client matters on a non-recourse basis. Your client
              retains their choice of counsel, and you continue to lead the
              legal work.
            </p>

            <div className={styles.heroActions}>
              <Link
                href="/contact?service=advocate-funding#evaluation"
                className={styles.primaryButton}
              >
                Request a client case review
                <ArrowUpRight size={17} />
              </Link>

              <a href="#assessment" className={styles.textButton}>
                Understand the process
                <ArrowRight size={17} />
              </a>
            </div>

            <div className={styles.heroTrust}>
              <span className={styles.trustIcon}>
                <ShieldCheck size={19} />
              </span>
              <span>
                Independent assessment. Client-led representation.
              </span>
            </div>
          </motion.div>
        </div>

        <a href="#matters" className={styles.scrollCue}>
          <span>EXPLORE THE OPPORTUNITY</span>
          <span className={styles.scrollLine} />
        </a>
      </section>

      {/* MATTERS WE CAN ASSESS */}
      <section className={styles.mattersSection} id="matters">
        <div className={styles.sectionContainer}>
          <motion.div
            className={styles.sectionHeading}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={reveal}
            transition={transition}
          >
            <div>
              <div className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                POTENTIAL FUNDING MATTERS
              </div>
              <h2>
                Matters we can <span>assess.</span>
              </h2>
            </div>

            <p>
              We consider eligible matters across a range of commercial
              disputes and proceedings. Each matter is assessed independently
              on its own facts and circumstances.
            </p>
          </motion.div>

          <div className={styles.matterGrid}>
            {matters.map((matter, index) => {
              const Icon = matter.icon;

              return (
                <motion.article
                  className={styles.matterCard}
                  key={matter.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  transition={{
                    ...transition,
                    delay: reduceMotion ? 0 : index * 0.09,
                  }}
                >
                  <div className={styles.matterCardTop}>
                    <span className={styles.matterNumber}>
                      {matter.number}
                    </span>
                    <span className={styles.matterIcon}>
                      <Icon size={23} strokeWidth={1.7} />
                    </span>
                  </div>

                  <h3>{matter.title}</h3>
                  <p>{matter.description}</p>

                  <span className={styles.matterCardLine}>
                    <span />
                  </span>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FUNDING ARRANGEMENT */}
      <section className={styles.fundingSection} id="funding">
        <div className={styles.fundingPattern} />

        <div className={styles.fundingContainer}>
          <motion.div
            className={styles.fundingIntro}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={reveal}
            transition={transition}
          >
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              THE FUNDING ARRANGEMENT
            </div>

            <h2>
              Funding for the client’s matter,
              <span> with counsel’s role preserved.</span>
            </h2>

            <p>
              The client is the funding counterparty. Approved costs may
              include agreed counsel, expert or procedural expenses,
              depending on the matter and the signed agreement.
            </p>

            <p>
              The funder’s return is linked to actual recovery under the
              agreement.
            </p>

            <Link
              href="/contact?service=advocate-funding#evaluation"
              className={styles.fundingLink}
            >
              Discuss a client matter
              <ArrowUpRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            className={styles.fundingVisual}
            initial={reduceMotion ? false : { opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
          >
            <div className={styles.fundingVisualHeader}>
              <span>HOW THE ARRANGEMENT WORKS</span>
              <span className={styles.fundingVisualIcon}>
                <Landmark size={17} />
              </span>
            </div>

            <div className={styles.flowDiagram}>
              <div className={styles.flowNode}>
                <span className={styles.flowNodeIcon}>
                  <UserRoundCheck size={21} />
                </span>
                <span className={styles.flowNodeText}>
                  <strong>Client</strong>
                  <span>Funding counterparty</span>
                </span>
                <span className={styles.flowNodeNumber}>01</span>
              </div>

              <div className={styles.flowConnector}>
                <span />
                <span className={styles.connectorLabel}>
                  Funding agreement
                </span>
                <span />
              </div>

              <div className={styles.flowNode}>
                <span className={styles.flowNodeIcon}>
                  <Building2 size={21} />
                </span>
                <span className={styles.flowNodeText}>
                  <strong>Law Bridge Capital</strong>
                  <span>Funding consideration and agreed costs</span>
                </span>
                <span className={styles.flowNodeNumber}>02</span>
              </div>

              <div className={styles.flowConnector}>
                <span />
                <span className={styles.connectorLabel}>
                  Approved cost coverage
                </span>
                <span />
              </div>

              <div className={styles.flowNode}>
                <span className={styles.flowNodeIcon}>
                  <Gavel size={21} />
                </span>
                <span className={styles.flowNodeText}>
                  <strong>Client-appointed counsel</strong>
                  <span>Independent legal representation</span>
                </span>
                <span className={styles.flowNodeNumber}>03</span>
              </div>
            </div>

            <div className={styles.fundingVisualFooter}>
              <ShieldCheck size={16} />
              <span>Counsel’s independent role is preserved.</span>
            </div>
          </motion.div>
        </div>

        <div className={styles.principlesContainer}>
          {principles.map((principle, index) => {
            const Icon = principle.icon;

            return (
              <motion.div
                className={styles.principle}
                key={principle.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                transition={{
                  ...transition,
                  delay: reduceMotion ? 0 : index * 0.07,
                }}
              >
                <span className={styles.principleIcon}>
                  <Icon size={18} />
                </span>
                <span className={styles.principleText}>
                  <strong>{principle.title}</strong>
                  <span>{principle.description}</span>
                </span>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ASSESSMENT PROCESS */}
      <section className={styles.processSection} id="assessment">
        <div className={styles.sectionContainer}>
          <motion.div
            className={styles.processHeading}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={reveal}
            transition={transition}
          >
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              FROM ENQUIRY TO DECISION
            </div>

            <h2>
              How a client matter is <span>assessed.</span>
            </h2>

            <p>
              A structured process designed to review the matter, establish
              eligibility and document any approved funding arrangement.
            </p>
          </motion.div>

          <div className={styles.processLayout}>
            <div className={styles.processTimeline}>
              {steps.map((step, index) => (
                <button
                  type="button"
                  key={step.number}
                  className={`${styles.processStep} ${
                    activeStep === index ? styles.processStepActive : ""
                  }`}
                  onClick={() => setActiveStep(index)}
                  aria-pressed={activeStep === index}
                >
                  <span className={styles.processStepNumber}>
                    {step.number}
                  </span>

                  <span className={styles.processStepText}>
                    <strong>{step.title}</strong>
                    <small>{step.short}</small>
                  </span>

                  <span className={styles.processStepArrow}>
                    <ChevronRight size={17} />
                  </span>
                </button>
              ))}
            </div>

            <div className={styles.processDetail}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.number}
                  className={styles.processDetailInner}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={transition}
                >
                  <div className={styles.processDetailTop}>
                    <span>STEP {active.number} / 04</span>
                    <span className={styles.processDetailIcon}>
                      <active.icon size={22} />
                    </span>
                  </div>

                  <h3>{active.title}</h3>
                  <p>{active.description}</p>

                  <div className={styles.checklistHeading}>
                    THIS STAGE COVERS
                  </div>

                  <ul className={styles.checklist}>
                    {active.checklist.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={styles.processDetailFooter}>
                    <span>{active.number} OF 04</span>
                    <div className={styles.processProgress}>
                      <span
                        style={{
                          width: `${((activeStep + 1) / steps.length) * 100}%`,
                        }}
                      />
                    </div>

                    <button
                      type="button"
                      aria-label={
                        activeStep === 3
                          ? "Return to first step"
                          : "Next assessment step"
                      }
                      onClick={() =>
                        setActiveStep((current) => (current + 1) % steps.length)
                      }
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>

                  <div className={styles.processNote}>
                    <ShieldCheck size={16} />
                    <p>{active.note}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className={styles.faqLink}>
            <span>Have questions about the process?</span>
            <Link href="/faqs#advocates">
              Read FAQs for advocates
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaDecoration} />

        <div className={styles.ctaContainer}>
          <motion.div
            className={styles.ctaContent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={reveal}
            transition={transition}
          >
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              START A CONVERSATION
            </div>

            <h2>
              Have a client matter
              <span> in mind?</span>
            </h2>

            <p>
              Start with a brief summary and the estimated case budget.
              Keep privileged materials for a later, agreed review process.
            </p>

            <div className={styles.ctaActions}>
              <Link
                href="/contact?service=advocate-funding#evaluation"
                className={styles.primaryButton}
              >
                Request a client case review
                <ArrowUpRight size={17} />
              </Link>

              <a href="tel:+919324856472" className={styles.textButton}>
                <Phone size={16} />
                +91 93248 56472
              </a>
            </div>
          </motion.div>

          <motion.aside
            className={styles.ctaSide}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={transition}
          >
            <span className={styles.ctaSideIcon}>
              <MessageCircle size={23} />
            </span>

            <span className={styles.ctaSideLabel}>
              YOUR NEXT STEP
            </span>

            <h3>
              Introduce a matter for preliminary funding consideration.
            </h3>

            <div className={styles.ctaSideDivider} />

            <Link href="/contact?service=advocate-funding#evaluation">
              Begin an enquiry
              <ArrowUpRight size={16} />
            </Link>
          </motion.aside>
        </div>
      </section>
    </main>
  );
}

