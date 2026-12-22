
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CarFront,
  Check,
  ChevronRight,
  ClipboardCheck,
  FileSearch,
  FileText,
  Gavel,
  HeartPulse,
  Home,
  Scale,
  ShieldCheck,
  Ship,
  Users,
} from "lucide-react";
import styles from "./page.module.css";

import type { Variants } from "framer-motion";

const reveal: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const designedFor = [
  {
    number: "01",
    icon: HeartPulse,
    title: "Life, health & personal accident",
    description: "Disputes involving life, medical and personal accident insurance policies.",
  },
  {
    number: "02",
    icon: CarFront,
    title: "Motor & vehicle insurance",
    description: "Disputed vehicle damage, loss, liability and motor insurance claims.",
  },
  {
    number: "03",
    icon: Home,
    title: "Property, fire & burglary",
    description: "Claims involving property damage, fire, theft and burglary-related losses.",
  },
  {
    number: "04",
    icon: Ship,
    title: "Marine, cargo & transit",
    description: "Disputes arising from cargo damage, transit loss and marine insurance.",
  },
  {
    number: "05",
    icon: Building2,
    title: "Engineering & business interruption",
    description: "Claims involving engineering risks, operational disruption and business losses.",
  },
  {
    number: "06",
    icon: BriefcaseBusiness,
    title: "Liability & specialist insurance",
    description: "Professional indemnity, cyber, liability and other eligible insurance disputes.",
  },
];

const reasons = [
  "Available for individual policyholders, nominees, beneficiaries and businesses",
  "Assessment of rejected, delayed, underpaid and partially admitted claims",
  "Non-recourse funding for approved costs under a written agreement",
  "Agreed commercial return linked to actual recovery",
  "Legal representation through independently engaged advocates",
];

const framework = [
  {
    number: "01",
    title: "Share the dispute",
    description:
      "Provide a factual summary, insurance category, disputed amount and the insurer’s latest response.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Review the documents",
    description:
      "We assess the policy, claim submission, supporting records and correspondence. Detailed underwriting scope and any fee are agreed after preliminary eligibility.",
    icon: FileSearch,
  },
  {
    number: "03",
    title: "Confirm funding",
    description:
      "Approved matters receive a written proposal defining the funded costs, responsibilities and recovery-linked commercial terms.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Pursue the claim",
    description:
      "Your engaged advocate advises on the appropriate resolution route and conducts the legal process, with funding provided within the agreed scope.",
    icon: Gavel,
  },
];

const deliverables = [
  "Preliminary funding eligibility assessment",
  "Policy and dispute documentation review",
  "Assessment of merits and recovery economics",
  "Funding proposal for approved matters",
  "Agreed case budget and funding scope",
  "Coordination and progress monitoring",
];

const applications = [
  "A claim has been rejected or repudiated",
  "Payment is delayed or withheld",
  "Only part of the claim has been admitted",
  "The assessed loss or settlement amount is disputed",
  "Policy coverage or exclusions are disputed",
  "A household or business needs funding to pursue a viable insurance dispute",
];

export default function InsuranceClaimFundingPage() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={`${styles.section} ${styles.hero}`} id="top">
        <div className={styles.heroOverlay} />
        <div className={styles.heroInner}>
          <motion.div
            className={styles.heroContent}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
          >
            <motion.div variants={reveal} className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              For individuals, families and businesses
            </motion.div>

            <motion.h1 variants={reveal}>
              Disputed Insurance
              <br />
              <span>Claim Funding</span>
            </motion.h1>

            <motion.p variants={reveal} className={styles.heroLead}>
              Pursue your rightful insurance claim with financial support for
              the legal process.
            </motion.p>

            <motion.p variants={reveal} className={styles.heroDescription}>
              Law Bridge Capital extends legal process funding to eligible
              disputed insurance claims across sectors. Whether a claim has
              been rejected, remains unpaid or has been settled for a disputed
              amount, we assess the merits and can fund agreed legal expenses
              on a non-recourse basis.
            </motion.p>

            <motion.div variants={reveal} className={styles.heroActions}>
              <Link
                href="/contact?service=insurance-funding#evaluation"
                className={styles.primaryButton}
              >
                Request an insurance claim review
                <ArrowUpRight size={17} />
              </Link>
              <Link href="#designed-for" className={styles.textLink}>
                Explore the solution
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.heroSide}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            <div className={styles.heroSideRule} />
            <span className={styles.heroSideLabel}>A considered approach</span>
            <p>Policy review.</p>
            <p>Merits assessment.</p>
            <p>Recovery-led funding.</p>
            <span className={styles.heroSideIndex}>LBC / INSURANCE</span>
          </motion.div>
        </div>

        <div className={styles.heroBottom}>
          <span>LAW BRIDGE CAPITAL</span>
          <span>LEGAL PROCESS FUNDING</span>
          <a href="#designed-for" aria-label="Scroll to designed for">
            <ChevronRight size={18} />
          </a>
        </div>
      </section>

      {/* DESIGNED FOR */}
      <section
        className={`${styles.section} ${styles.designedSection}`}
        id="designed-for"
      >
        <div className={styles.sectionInner}>
          <motion.div
            className={styles.sectionHeading}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <div>
              <span className={styles.sectionEyebrow}>05 / AREAS OF COVERAGE</span>
              <h2>
                Funding across
                <br />
                <span>insurance disputes.</span>
              </h2>
            </div>
            <p className={styles.headingAside}>
              We consider eligible disputed claims across a broad range of
              personal and commercial insurance categories.
            </p>
          </motion.div>

          <div className={styles.coverageGrid}>
            {designedFor.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  className={styles.coverageItem}
                  key={item.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  transition={{ delay: index * 0.06 }}
                >
                  <div className={styles.coverageTop}>
                    <span>{item.number}</span>
                    <Icon size={21} strokeWidth={1.55} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className={styles.coverageLine} />
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className={`${styles.section} ${styles.whySection}`} id="why-it-matters">
        <div className={styles.sectionInner}>
          <div className={styles.whyLayout}>
            <motion.div
              className={styles.whyIntro}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
            >
              <span className={styles.sectionEyebrow}>THE FINANCIAL REALITY</span>
              <h2>
                An insurance dispute can create a
                <span> second financial burden.</span>
              </h2>
              <p>
                After a loss, paying to challenge an insurer’s decision can
                place additional pressure on a household or business. We
                assess the policy, claim documents and reasons for the dispute
                to determine whether funding the legal process is commercially
                viable.
              </p>
              <div className={styles.whyFootnote}>
                <ShieldCheck size={20} strokeWidth={1.5} />
                <span>Merits-led assessment. Recovery-focused support.</span>
              </div>
            </motion.div>

            <motion.div
              className={styles.reasonsPanel}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
            >
              <div className={styles.reasonsHeader}>
                <span>HOW WE APPROACH IT</span>
                <Scale size={20} strokeWidth={1.5} />
              </div>
              {reasons.map((reason, index) => (
                <div className={styles.reason} key={reason}>
                  <span className={styles.reasonNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{reason}</p>
                  <Check size={17} />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FRAMEWORK */}
      <section className={`${styles.section} ${styles.frameworkSection}`} id="framework">
        <div className={styles.sectionInner}>
          <motion.div
            className={styles.frameworkHeading}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <div>
              <span className={styles.sectionEyebrow}>OUR FRAMEWORK / 04 STEPS</span>
              <h2>
                From the insurer’s decision
                <br />
                <span>to a funding decision.</span>
              </h2>
            </div>
            <p>
              Each claim is evaluated individually. Coverage, policy
              conditions, documentation, the insurer’s position and the
              expected cost of pursuing the matter inform the assessment.
            </p>
          </motion.div>

          <div className={styles.frameworkGrid}>
            {framework.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  className={styles.frameworkCard}
                  key={step.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className={styles.frameworkCardTop}>
                    <span>{step.number}</span>
                    <Icon size={23} strokeWidth={1.5} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index !== framework.length - 1 && (
                    <div className={styles.frameworkArrow}>
                      <ArrowRight size={16} />
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT YOU RECEIVE */}
      <section className={`${styles.section} ${styles.receiveSection}`} id="what-you-receive">
        <div className={styles.sectionInner}>
          <motion.div
            className={styles.receiveHeading}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <span className={styles.sectionEyebrow}>BEYOND THE FUNDING DECISION</span>
            <h2>
              Actionable intelligence.
              <br />
              <span>Practical recommendations.</span>
            </h2>
            <p>
              A structured assessment to help determine the viability and
              practical requirements of pursuing your insurance dispute.
            </p>
          </motion.div>

          <div className={styles.receiveGrid}>
            {deliverables.map((item, index) => (
              <motion.div
                className={styles.receiveItem}
                key={item}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={reveal}
                transition={{ delay: index * 0.05 }}
              >
                <span className={styles.receiveNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.receiveCheck}>
                  <Check size={16} />
                </span>
                <p>{item}</p>
              </motion.div>
            ))}
          </div>

          <div className={styles.receiveFooter}>
            <BadgeCheck size={19} strokeWidth={1.6} />
            <span>Each proposal is subject to individual assessment and approval.</span>
          </div>
        </div>
      </section>

      {/* IDEAL APPLICATIONS */}
      <section className={`${styles.section} ${styles.applicationsSection}`} id="ideal-applications">
        <div className={styles.sectionInner}>
          <div className={styles.applicationsLayout}>
            <motion.div
              className={styles.applicationsIntro}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
            >
              <span className={styles.sectionEyebrow}>IS THIS RIGHT FOR YOU?</span>
              <h2>
                Use this solution
                <span> when you need to:</span>
              </h2>
              <p>
                A disputed claim may have several dimensions. The starting
                point is understanding the insurer’s position and the
                commercial viability of pursuing the matter.
              </p>
              <Link href="/faqs#insurance" className={styles.faqLink}>
                Read insurance funding FAQs
                <ArrowUpRight size={17} />
              </Link>
            </motion.div>

            <div className={styles.applicationList}>
              {applications.map((item, index) => (
                <motion.div
                  className={styles.applicationItem}
                  key={item}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  transition={{ delay: index * 0.05 }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                  <ArrowUpRight size={17} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={`${styles.section} ${styles.finalSection}`} id="evaluation">
        <div className={styles.finalDecoration} />
        <motion.div
          className={styles.finalContent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
        >
          <div className={styles.finalIcon}>
            <Users size={25} strokeWidth={1.4} />
          </div>
          <span className={styles.finalEyebrow}>YOUR NEXT DECISION STARTS HERE</span>
          <h2>
            Pursue your rightful insurance claim with financial support for
            the legal process.
          </h2>
          <p>
            Start with a preliminary review of your disputed insurance claim.
          </p>
          <Link
            href="/contact?service=insurance-funding#evaluation"
            className={styles.finalButton}
          >
            Request an insurance claim review
            <ArrowUpRight size={18} />
          </Link>
          <span className={styles.finalNote}>
            Every matter is considered individually.
          </span>
        </motion.div>
        <div className={styles.finalBottom}>
          <span>LAW BRIDGE CAPITAL</span>
          <span>BRIDGING CLAIMS AND CAPITAL</span>
        </div>
      </section>
    </main>
  );
}
