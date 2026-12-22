
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Scale,
  BriefcaseBusiness,
  Landmark,
  Globe2,
  FileCheck2,
  ShieldCheck,
  ChartNoAxesCombined,
  Gavel,
  Handshake,
  ClipboardCheck,
  CircleCheck,
  Wallet,
  Building2,
  FileSearch,
  Target,
  BadgeCheck,
  ChevronRight,
} from "lucide-react";

import styles from "./page.module.css";

const designedFor = [
  {
    number: "01",
    icon: BriefcaseBusiness,
    title: "Commercial recovery claims",
    description:
      "Eligible commercial claims involving unpaid dues, contractual breaches and outstanding receivables.",
  },
  {
    number: "02",
    icon: Scale,
    title: "Litigation & arbitration",
    description:
      "Suitable domestic and international disputes requiring financial support through the legal process.",
  },
  {
    number: "03",
    icon: FileCheck2,
    title: "Award & decree enforcement",
    description:
      "Enforcement proceedings involving eligible court judgments and arbitral awards.",
  },
  {
    number: "04",
    icon: Landmark,
    title: "Insolvency & NCLT matters",
    description:
      "Eligible insolvency-related claims and commercial recovery proceedings.",
  },
  {
    number: "05",
    icon: Globe2,
    title: "Cross-border recovery",
    description:
      "Claims involving international counterparties and identifiable enforcement routes.",
  },
  {
    number: "06",
    icon: Handshake,
    title: "Structured settlements",
    description:
      "Suitable settlement initiatives where agreed legal and related costs require funding support.",
  },
];

const assessment = [
  {
    number: "01",
    title: "Legal merit",
    icon: Scale,
    description:
      "We examine the underlying cause of action, limitation, contractual rights and evidentiary strength.",
  },
  {
    number: "02",
    title: "Recovery economics",
    icon: ChartNoAxesCombined,
    description:
      "We evaluate claim value, expected costs, duration and risk-adjusted recovery potential.",
  },
  {
    number: "03",
    title: "Counterparty",
    icon: Building2,
    description:
      "We consider operational status, financial capacity, asset visibility and relevant insolvency signals.",
  },
  {
    number: "04",
    title: "Execution strategy",
    icon: Target,
    description:
      "We assess settlement leverage, forum, enforcement complexity and realistic recovery timelines.",
  },
];

const deliverables = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Preliminary eligibility decision",
    description:
      "An initial view on whether the matter may be suitable for further consideration.",
  },
  {
    number: "02",
    icon: FileSearch,
    title: "Detailed underwriting assessment",
    description:
      "A structured review of legal merits, evidence, costs and recovery prospects.",
  },
  {
    number: "03",
    icon: BadgeCheck,
    title: "Risk-calibrated commercial proposal",
    description:
      "A proposed funding structure based on the specific characteristics of the matter.",
  },
  {
    number: "04",
    icon: ChartNoAxesCombined,
    title: "Case-management framework",
    description:
      "A coordinated approach to funding, legal milestones and recovery considerations.",
  },
  {
    number: "05",
    icon: Gavel,
    title: "Recovery & enforcement roadmap",
    description:
      "A practical outline of the potential route from proceedings to realised recovery.",
  },
];

const applications = [
  "Outstanding invoices and trade receivables",
  "Domestic or international arbitration",
  "Commercial and civil recovery disputes",
  "Execution of judgments and awards",
  "Eligible insolvency-led recoveries",
  "Cross-border claims with an identifiable enforcement route",
];

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function LegalProcessFundingPage() {
  const reduceMotion = useReducedMotion();

  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: "easeOut" as const };

  return (
    <main className={styles.page}>
      {/* 01 — HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBackground} aria-hidden="true" />
        <div className={styles.heroOverlay} aria-hidden="true" />

        <div className={styles.container}>
          <motion.div
            className={styles.heroContent}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              CAPITAL FOR QUALIFIED COMMERCIAL CLAIMS
            </div>

            <h1>
              Legal Process
              <span>Funding.</span>
            </h1>

            <p className={styles.heroLead}>
              Pursue a meritorious claim without allowing legal spend to
              constrain working capital.
            </p>

            <p className={styles.heroDescription}>
              Law Bridge Capital evaluates and funds eligible litigation,
              arbitration, insolvency, enforcement and commercial recovery
              matters through a disciplined, risk-led process.
            </p>

            <div className={styles.heroActions}>
              <Link
                href="/contact?service=funding#evaluation"
                className={styles.primaryButton}
              >
                Request a preliminary evaluation
                <ArrowUpRight size={18} />
              </Link>

              <a href="#designed-for" className={styles.textButton}>
                Explore funding applications
                <ArrowRight size={17} />
              </a>
            </div>

            <div className={styles.heroTrust}>
              <span className={styles.trustIcon}>
                <ShieldCheck size={19} />
              </span>
              <span>Independent assessment. Performance-led structure.</span>
            </div>
          </motion.div>
        </div>

        <a href="#designed-for" className={styles.scrollCue}>
          <span>EXPLORE THE SOLUTION</span>
          <span className={styles.scrollLine} />
        </a>
      </section>

      {/* 02 — DESIGNED FOR */}
      <section className={styles.designedSection} id="designed-for">
        <div className={styles.container}>
          <motion.div
            className={styles.sectionHeading}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={transition}
          >
            <div>
              <div className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                FUNDING APPLICATIONS
              </div>

              <h2>
                Designed for
                <span> complex recoveries.</span>
              </h2>
            </div>

            <p>
              We consider a range of commercial disputes and recovery
              proceedings where funding may help move a viable claim forward.
            </p>
          </motion.div>

          <div className={styles.designedGrid}>
            {designedFor.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className={styles.designedCard}
                  key={item.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reveal}
                  transition={{
                    ...transition,
                    delay: reduceMotion ? 0 : index * 0.05,
                  }}
                >
                  <div className={styles.cardTop}>
                    <span className={styles.cardNumber}>{item.number}</span>
                    <span className={styles.cardIcon}>
                      <Icon size={23} strokeWidth={1.7} />
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <span className={styles.cardBottomLine}>
                    <span />
                  </span>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 — WHY IT MATTERS */}
      <section className={styles.whySection} id="why-funding">
        <div className={styles.whyPattern} aria-hidden="true" />

        <div className={styles.container}>
          <div className={styles.whyLayout}>
            <motion.div
              className={styles.whyIntro}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={transition}
            >
              <div className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                THE COMMERCIAL REALITY
              </div>

              <h2>
                A strong claim should not become a
                <span> liquidity problem.</span>
              </h2>

              <p>
                Legal costs, delayed outcomes and enforcement uncertainty can
                discourage businesses from pursuing valid recoveries. Our
                model evaluates the claim as a commercial asset and, where
                approved, supports the legal process without fixed EMIs or
                conventional repayment obligations.
              </p>

              <div className={styles.whyStatement}>
                <span>
                  <ShieldCheck size={20} />
                </span>
                <p>
                  Funding consideration is based on the merits and economics
                  of the matter, not simply the amount claimed.
                </p>
              </div>
            </motion.div>

            <motion.div
              className={styles.benefitPanel}
              initial={reduceMotion ? false : { opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={transition}
            >
              <div className={styles.benefitPanelHeader}>
                <span>THE FUNDING APPROACH</span>
                <span className={styles.panelIcon}>
                  <Landmark size={19} />
                </span>
              </div>

              <div className={styles.benefitList}>
                <div className={styles.benefitItem}>
                  <span className={styles.benefitNumber}>01</span>
                  <div>
                    <h3>Non-recourse structure</h3>
                    <p>Subject to the executed funding agreement.</p>
                  </div>
                </div>

                <div className={styles.benefitItem}>
                  <span className={styles.benefitNumber}>02</span>
                  <div>
                    <h3>No EMI or fixed periodic repayment</h3>
                    <p>
                      No conventional fixed monthly repayment schedule.
                    </p>
                  </div>
                </div>

                <div className={styles.benefitItem}>
                  <span className={styles.benefitNumber}>03</span>
                  <div>
                    <h3>Return linked to actual recovery</h3>
                    <p>
                      Commercial return structured around realised recovery.
                    </p>
                  </div>
                </div>

                <div className={styles.benefitItem}>
                  <span className={styles.benefitNumber}>04</span>
                  <div>
                    <h3>Independent assessment</h3>
                    <p>
                      Legal, financial and recovery considerations reviewed
                      together.
                    </p>
                  </div>
                </div>

                <div className={styles.benefitItem}>
                  <span className={styles.benefitNumber}>05</span>
                  <div>
                    <h3>Aligned recovery strategy</h3>
                    <p>
                      Strategy considered in the context of the claimant's
                      recovery outcome.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 04 — OUR FRAMEWORK */}
      <section className={styles.frameworkSection} id="our-framework">
        <div className={styles.container}>
          <motion.div
            className={styles.frameworkHeading}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={transition}
          >
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              OUR UNDERWRITING FRAMEWORK
            </div>

            <h2>
              Every funding decision
              <span> begins with evidence.</span>
            </h2>

            <p>
              Approval is not based on claim value alone. We assess the legal
              merits, documentary record, counterparty capacity, enforcement
              path and recovery economics together.
            </p>
          </motion.div>

          <div className={styles.frameworkGrid}>
            {assessment.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className={styles.frameworkCard}
                  key={item.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reveal}
                  transition={{
                    ...transition,
                    delay: reduceMotion ? 0 : index * 0.07,
                  }}
                >
                  <div className={styles.frameworkCardTop}>
                    <span>{item.number}</span>
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className={styles.frameworkCardRule} />
                </motion.article>
              );
            })}
          </div>

          <div className={styles.frameworkFooter}>
            <span>
              <FileCheck2 size={18} />
            </span>
            <p>
              Each matter is considered individually. Funding remains subject
              to underwriting, internal approval and definitive documentation.
            </p>
          </div>
        </div>
      </section>

      {/* 05 — WHAT YOU RECEIVE */}
      <section className={styles.receiveSection} id="what-you-receive">
        <div className={styles.container}>
          <motion.div
            className={styles.receiveHeading}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={transition}
          >
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              BEYOND CAPITAL
            </div>

            <h2>
              Actionable intelligence.
              <span> Practical recommendations.</span>
            </h2>

            <p>
              A structured evaluation designed to bring clarity to the
              funding decision and the potential recovery pathway.
            </p>
          </motion.div>

          <div className={styles.receiveLayout}>
            <div className={styles.receiveVisual}>
              <div className={styles.receiveVisualTop}>
                <span>THE EVALUATION OUTCOME</span>
                <span>
                  <ShieldCheck size={19} />
                </span>
              </div>

              <div className={styles.receiveVisualMain}>
                <div className={styles.receiveVisualIcon}>
                  <FileCheck2 size={34} strokeWidth={1.5} />
                </div>

                <h3>A clearer view of the claim.</h3>

                <p>
                  From preliminary eligibility to a structured recovery
                  roadmap.
                </p>
              </div>

              <div className={styles.receiveVisualFooter}>
                <span>01</span>
                <span />
                <span>ASSESSMENT</span>
                <span />
                <span>02</span>
                <span />
                <span>PROPOSAL</span>
              </div>
            </div>

            <div className={styles.receiveList}>
              {deliverables.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    className={styles.receiveItem}
                    key={item.number}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={reveal}
                    transition={{
                      ...transition,
                      delay: reduceMotion ? 0 : index * 0.05,
                    }}
                  >
                    <span className={styles.receiveNumber}>
                      {item.number}
                    </span>

                    <span className={styles.receiveIcon}>
                      <Icon size={20} />
                    </span>

                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    <CircleCheck
                      className={styles.receiveCheck}
                      size={18}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 06 — IDEAL APPLICATIONS */}
      <section className={styles.applicationsSection} id="ideal-applications">
        <div className={styles.container}>
          <div className={styles.applicationsLayout}>
            <motion.div
              className={styles.applicationsIntro}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={transition}
            >
              <div className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                WHERE IT CAN HELP
              </div>

              <h2>
                Use this solution
                <span> when you need to:</span>
              </h2>

              <p>
                Funding consideration may be relevant at different stages of
                a commercial dispute, from pursuing a claim to enforcing a
                successful outcome.
              </p>
            </motion.div>

            <div className={styles.applicationList}>
              {applications.map((item, index) => (
                <motion.div
                  className={styles.applicationItem}
                  key={item}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={reveal}
                  transition={{
                    ...transition,
                    delay: reduceMotion ? 0 : index * 0.05,
                  }}
                >
                  <span className={styles.applicationNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className={styles.applicationText}>{item}</span>

                  <ChevronRight
                    size={19}
                    className={styles.applicationArrow}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07 — FINAL CTA */}
      <section className={styles.ctaSection} id="evaluation">
        <div className={styles.ctaDecoration} aria-hidden="true" />

        <div className={styles.container}>
          <div className={styles.ctaLayout}>
            <motion.div
              className={styles.ctaContent}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={transition}
            >
              <div className={styles.eyebrow}>
                <span className={styles.eyebrowLine} />
                YOUR NEXT DECISION STARTS HERE
              </div>

              <h2>
                Pursue a meritorious claim without allowing legal spend to
                <span> constrain working capital.</span>
              </h2>

              <p>
                Start a conversation with Law Bridge Capital to explore
                whether your matter may qualify for funding consideration.
              </p>

              <Link
                href="/contact?service=funding#evaluation"
                className={styles.primaryButton}
              >
                Request a preliminary evaluation
                <ArrowUpRight size={18} />
              </Link>
            </motion.div>

            <motion.aside
              className={styles.ctaAside}
              initial={reduceMotion ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={transition}
            >
              <span className={styles.ctaAsideIcon}>
                <Wallet size={24} />
              </span>

              <span className={styles.ctaAsideLabel}>TAKE THE FIRST STEP</span>

              <h3>Every claim begins with a conversation.</h3>

              <p>
                Share the basic details of your matter for a preliminary
                assessment.
              </p>

              <div className={styles.ctaAsideDivider} />

              <Link href="/contact?service=funding#evaluation">
                Begin an enquiry
                <ArrowUpRight size={17} />
              </Link>
            </motion.aside>
          </div>
        </div>
      </section>
    </main>
  );
}
