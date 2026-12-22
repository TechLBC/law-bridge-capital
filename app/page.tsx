"use client";

import { useState } from "react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DisclaimerModal from "@/components/DisclaimerModal";
import styles from "./Home.module.css";
import ServicesSection from "@/components/home/ServiceSection";



interface Country {
  name: string;
  region: string;
  detail?: string;
  flag: string;
  x: string;
  y: string;
  width: string;
  height: string;
}

const countries: Country[] = [
  { name: "Malaysia", region: "Asia", flag: "https://flagcdn.com/w320/my.png", x: "5%", y: "5%", width: "30%", height: "18%" },
  { name: "Thailand", region: "Asia", flag: "https://flagcdn.com/w320/th.png", x: "35%", y: "5%", width: "28%", height: "18%" },
  { name: "Sri Lanka", region: "Asia", flag: "https://flagcdn.com/w320/lk.png", x: "63%", y: "5%", width: "30%", height: "18%" },
  { name: "Singapore", region: "Asia", flag: "https://flagcdn.com/w320/sg.png", x: "8%", y: "23%", width: "25%", height: "18%" },
  { name: "India", region: "Asia", detail: "Core Base", flag: "https://flagcdn.com/w320/in.png", x: "65%", y: "23%", width: "27%", height: "18%" },
  { name: "Oman", region: "Middle East", flag: "https://flagcdn.com/w320/om.png", x: "33%", y: "23%", width: "32%", height: "18%" },
  { name: "United Arab Emirates", region: "Middle East", detail: "Dubai", flag: "https://flagcdn.com/w320/ae.png", x: "5%", y: "41%", width: "30%", height: "18%" },
  { name: "Saudi Arabia", region: "Middle East", flag: "https://flagcdn.com/w320/sa.png", x: "35%", y: "41%", width: "28%", height: "18%" },
  { name: "Iran", region: "Middle East", flag: "https://flagcdn.com/w320/ir.png", x: "63%", y: "41%", width: "30%", height: "18%" },
  { name: "United Kingdom", region: "Europe", detail: "London", flag: "https://flagcdn.com/w320/gb.png", x: "8%", y: "59%", width: "25%", height: "18%" },
  { name: "Ireland", region: "Europe", flag: "https://flagcdn.com/w320/ie.png", x: "33%", y: "59%", width: "32%", height: "18%" },
  { name: "Netherlands", region: "Europe", flag: "https://flagcdn.com/w320/nl.png", x: "65%", y: "59%", width: "27%", height: "18%" },
  { name: "Bulgaria", region: "Europe", flag: "https://flagcdn.com/w320/bg.png", x: "5%", y: "77%", width: "30%", height: "18%" },
  { name: "Russia", region: "Europe", flag: "https://flagcdn.com/w320/ru.png", x: "35%", y: "77%", width: "28%", height: "18%" },
  { name: "Canada", region: "North America", flag: "https://flagcdn.com/w320/ca.png", x: "63%", y: "77%", width: "30%", height: "18%" },
  { name: "Mauritius", region: "Africa", flag: "https://flagcdn.com/w320/mu.png", x: "36%", y: "92%", width: "28%", height: "8%" },
];

const services = [
  {
    number: "01",
    eyebrow: "CAPITAL SOLUTIONS",
    title: "Legal Process Funding",
    description: "Funding consideration for eligible litigation, arbitration, insolvency, enforcement and commercial resolution matters.",
    image: "/images/legal-funding.jpg",
    href: "/services/legal-process-funding",
    alt: "Legal Process Funding",
  },
  {
    number: "02",
    eyebrow: "SPECIALISED FUNDING",
    title: "Insurance Claim Funding",
    description: "Funding consideration for eligible disputed insurance claims, including rejected, unpaid or disputed settlement matters.",
    image: "/images/credit-intelligence.jpg",
    href: "/services/insurance-claim-funding",
    alt: "Insurance Claim Funding",
  },
  {
    number: "03",
    eyebrow: "COMMERCIAL INTELLIGENCE",
    title: "Our Reports",
    description: "Six specialised reports supporting funding decisions, decree and award execution, trade credit, respondent assessment and verification.",
    image: "/images/underwriting.jpg",
    href: "/reports",
    alt: "Intelligence and Due Diligence Reports",
  },
  {
    number: "04",
    eyebrow: "BUSINESS PROTECTION",
    title: "B.R.I.D.G.E. Service",
    description: "A business protection service for stronger commercial agreements, business policies, trade documentation and dispute escalation procedures.",
    image: "/images/business-protection.jpg",
    href: "/services/business-protection-system",
    alt: "B.R.I.D.G.E. Business Protection",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Preliminary assessment",
    description: "Essential documents and the commercial context are reviewed to determine initial eligibility.",
    detail: "The process begins with an initial review of the matter, its documentation and commercial context. This helps establish whether the opportunity may fall within our preliminary funding criteria.",
    focus: ["Document review", "Initial eligibility", "Commercial context"],
  },
  {
    number: "02",
    title: "Underwriting & diligence",
    description: "Legal merit, limitation, evidence, counterparty strength and resolution feasibility are assessed.",
    detail: "Potential matters undergo a deeper examination of legal merits, available evidence, limitation considerations, counterparty strength and the practical feasibility of resolution.",
    focus: ["Legal and evidentiary review", "Counterparty assessment", "Resolution feasibility"],
  },
  {
    number: "03",
    title: "Investment decision",
    description: "Approved matters receive a tailored term sheet and structured onboarding framework.",
    detail: "Following the assessment, an investment decision is considered. Where a matter is approved, the proposed funding structure, commercial terms and onboarding requirements are set out for review.",
    focus: ["Investment assessment", "Tailored term sheet", "Structured onboarding"],
  },
  {
    number: "04",
    title: "Resolution execution",
    description: "The matter proceeds through the appropriate negotiation, litigation, arbitration or enforcement route.",
    detail: "The matter progresses through the relevant resolution strategy. Depending on its circumstances, this may involve negotiation, litigation, arbitration or enforcement, with the execution path aligned to the matter.",
    focus: ["Resolution strategy", "Execution planning", "Resolution pathway"],
  },
];

const advantages = [
  "Objective, multidisciplinary evaluation",
  "Commercially practical resolution planning",
  "Aligned, success-led funding structures",
  "Transparent scope and decision criteria",
];

const internationalCountries = [
  "India", "United Arab Emirates", "United Kingdom", "Singapore",
  "Canada", "Malaysia", "Thailand", "Sri Lanka", "Oman",
  "Saudi Arabia", "Ireland", "Netherlands", "Mauritius",
  "Bulgaria", "Africa",
];

export default function HomePage() {
  const [activeCountry, setActiveCountry] = useState<Country | null>(null);
  const [activeProcessStep, setActiveProcessStep] = useState(0);

  return (
    <main className={styles.homePage}>
      {/* HERO */}
      <section id="home-hero" className={styles.homeHero}>
        <div className={styles.heroBackground} aria-hidden="true">
          <Image
            src="/images/Hero-bg-home.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className={styles.heroBackgroundImage}
          />
          <div className={styles.heroBackgroundOverlay} />
          <div className={styles.heroBackgroundGrid} />
        </div>

        <div className={styles.heroContent}>
          <motion.div
            className={styles.heroText}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.heroEyebrow}><span /></div>

            <h1>
              Capital For
              <br />
              Strong Claims.
              <br />
              <em>Intelligence For Better Decisions.</em>
            </h1>

            <p className={styles.heroDescription}>
              Law Bridge Capital helps businesses and individuals pursue
              eligible
              <br />commercial and disputed insurance claims through
              structured legal
              <br />process funding. Our intelligence reports
              and business protection
              <br />services support informed decisions.
            </p>

            <div className={styles.heroActions}>
              <a href="/contact#evaluation" className={styles.primaryButton}>
                Request An Evaluation <span>↗</span>
              </a>
              <a href="#framework" className={styles.secondaryButton}>
                Explore Our Framework <span>↓</span>
              </a>
            </div>

            <div className={styles.heroTrust}>
              <span>Confidential preliminary review</span>
              <i />
              <span>India and cross-border matters</span>
            </div>
          </motion.div>

          <div className={styles.heroSideNote} aria-hidden="true">
            <span>LAW BRIDGE CAPITAL</span>
            <span>STRUCTURED INTELLIGENCE · STRATEGIC CAPITAL</span>
          </div>
        </div>

        <div className={styles.heroBottomLine}>
          <span>01 / A MORE INFORMED APPROACH</span>
          <a href="#framework" aria-label="Scroll to strategic framework">
            DISCOVER <span>↓</span>
          </a>
        </div>
      </section>

      {/* STRATEGIC FRAMEWORK */}
      <section id="framework" className={styles.frameworkSection}>
        <div className={styles.sectionContainer}>
          <div className={styles.frameworkTop}>
            <div className={styles.sectionEyebrow}>
              <span />
              OUR STRATEGIC FRAMEWORK
            </div>
          </div>

          <div className={styles.frameworkContent}>
            <motion.div
              className={styles.frameworkHeading}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
            >
              <h2>
                From Commercial Uncertainty
                <br />
                To A <em>Defensible Course Of Action.</em>
              </h2>
            </motion.div>

            <motion.div
              className={styles.frameworkCopy}
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p>
                A claim can be legally strong and still fail commercially.
                A promising counterparty can carry hidden exposure. A
                growing business can lose value through weak documentation.
              </p>
              <p>
                We connect the legal, financial and operational facts before
                capital is committed—so decisions are grounded in
                recoverability, not optimism.
              </p>
            </motion.div>
          </div>

          <div className={styles.frameworkFooter}>
            <span>LEGAL ANALYSIS</span>
            <span>FINANCIAL INTELLIGENCE</span>
            <span>OPERATIONAL EVALUATION</span>
            <span>RESOLUTION STRATEGY</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <ServicesSection />

      {/* ADVOCATES & LAW FIRMS */}
      <section className={styles.advocatesSection}>
        <div className={styles.advocatesBackdrop} aria-hidden="true">
          <span>CASE</span>
        </div>

        <div className={styles.sectionContainer}>
          <div className={styles.advocatesLayout}>
            <div className={styles.advocatesIntro}>
              <div className={styles.lightEyebrow}>
                <span />
                FOR ADVOCATES & LAW FIRMS
              </div>

              <h2>
                Strong Cases
                <br />
                Deserve A
                <br />
                <em>Way Forward.</em>
              </h2>

              <span className={styles.advocatesIndex}>A FUNDING PARTNERSHIP</span>
            </div>

            <div className={styles.advocatesDetails}>
              <div className={styles.advocatesMark}>01</div>
              <p>
                Introduce an eligible client matter for non-recourse funding
                consideration. Your client retains their choice of counsel,
                and you continue to lead the legal work.
              </p>

              <div className={styles.advocatesPromise}>
                <span>CLIENT-LED COUNSEL</span>
                <span>ELIGIBLE MATTER REVIEW</span>
                <span>STRUCTURED FUNDING CONSIDERATION</span>
              </div>

              <a href="/for-advocates" className={styles.lightTextLink}>
                EXPLORE CLIENT CASE FUNDING <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE FUNDING JOURNEY */}
      <section className={styles.processSection}>
        <div className={styles.sectionContainer}>
          <div className={styles.processHeading}>
            <div>
              <div className={styles.sectionEyebrow}>
                <span />
                LEGAL PROCESS FUNDING
              </div>
              <h2>
                A Disciplined Journey
                <br />
                <em>From Documents To Resolution.</em>
              </h2>
            </div>

            <p>
              Establish eligibility early, examine risk deeply and align
              funding with a realistic execution path.
            </p>
          </div>

          <div className={styles.processInteractive}>
            <div className={styles.processTrack} aria-label="Funding journey stages">
              <div className={styles.processTrackBase} />
              <motion.div
                className={styles.processTrackProgress}
                animate={{ width: `${(activeProcessStep / 3) * 100}%` }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />

              {processSteps.map((step, index) => {
                const isActive = activeProcessStep === index;
                const isComplete = index < activeProcessStep;

                return (
                  <button
                    key={step.number}
                    type="button"
                    className={`${styles.processStep} ${
                      isActive ? styles.processStepActive : ""
                    } ${isComplete ? styles.processStepComplete : ""}`}
                    onClick={() => setActiveProcessStep(index)}
                    aria-pressed={isActive}
                    aria-controls="process-detail-panel"
                  >
                    <span className={styles.processStepMarker}>
                      <span className={styles.processStepMarkerInner}>
                        {isComplete ? "✓" : step.number}
                      </span>
                    </span>

                    <span className={styles.processStepTitle}>
                      {step.title}
                    </span>

                    <span className={styles.processStepHint}>
                      {isActive ? "SELECTED STAGE" : "EXPLORE STAGE"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className={styles.processDetail}
              id="process-detail-panel"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProcessStep}
                  className={styles.processDetailInner}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                >
                  <div className={styles.processDetailIndex}>
                    <span>STAGE</span>
                    <strong>{processSteps[activeProcessStep].number}</strong>
                  </div>

                  <div className={styles.processDetailContent}>
                    <span className={styles.processDetailEyebrow}>
                      {`THE FUNDING JOURNEY / ${processSteps[activeProcessStep].number}`}
                    </span>

                    <h3>{processSteps[activeProcessStep].title}</h3>

                    <p>{processSteps[activeProcessStep].detail}</p>

                    <div className={styles.processFocusList}>
                      {processSteps[activeProcessStep].focus.map((item, index) => (
                        <span key={item}>
                          <i>{String(index + 1).padStart(2, "0")}</i>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.processDetailNavigation}>
                    <span>
                      {String(activeProcessStep + 1).padStart(2, "0")} / 04
                    </span>

                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveProcessStep((current) => Math.max(0, current - 1))
                        }
                        disabled={activeProcessStep === 0}
                        aria-label="Previous stage"
                      >
                        ←
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setActiveProcessStep((current) => Math.min(3, current + 1))
                        }
                        disabled={activeProcessStep === 3}
                        aria-label="Next stage"
                      >
                        →
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* WHY LAW BRIDGE CAPITAL */}
      <section className={styles.whySection}>
        <div className={styles.sectionContainer}>
          <div className={styles.whyLayout}>
            <motion.div
              className={styles.whyHeading}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
            >
              <div className={styles.sectionEyebrow}>
                <span />
                WHY LAW BRIDGE CAPITAL
              </div>

              <h2>
                We evaluate
                <br />
                the resolution.
                <br />
                <em>Not just the dispute.</em>
              </h2>

              <div className={styles.whyHeadingFooter}>
                <span>OUR APPROACH</span>
                <span>01 — 04</span>
              </div>
            </motion.div>

            <motion.div
              className={styles.whyDetails}
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className={styles.whyIntro}>
                Traditional analysis can stop at legal rights. Our approach
                goes further — examining counterparty intelligence, cost
                economics, settlement leverage and enforceability to understand
                the commercial opportunity.
              </p>

              <div className={styles.advantageGrid}>
                {advantages.map((advantage, index) => (
                  <motion.div
                    className={styles.advantageCard}
                    key={advantage}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                  >
                    <div className={styles.advantageCardTop}>
                      <span>0{index + 1}</span>
                      <span className={styles.advantageArrow}>↗</span>
                    </div>
                    <h3>{advantage}</h3>
                    <div className={styles.advantageCardLine} />
                  </motion.div>
                ))}
              </div>

              <a href="/about" className={styles.whyExploreLink}>
                DISCOVER OUR APPROACH <span>↗</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* GLOBAL PRESENCE */}
      <section className={styles.globalPresence}>
        <div className={styles.globalPresenceContainer}>
          <div className={styles.globalPresenceVisual}>
            <div className={styles.globalPresenceGlow} />

            <div className={styles.flagLogoWrapper}>
              <div className={styles.flagLogo}>
                {countries.map((country) => {
                  const isActive = activeCountry?.name === country.name;

                  return (
                    <button
                      key={country.name}
                      type="button"
                      className={`${styles.flagRegion} ${
                        isActive ? styles.activeFlag : ""
                      }`}
                      style={{
                        "--flag-x": country.x,
                        "--flag-y": country.y,
                        "--flag-width": country.width,
                        "--flag-height": country.height,
                        backgroundImage: `url(${country.flag})`,
                      } as CSSProperties}
                      onMouseEnter={() => setActiveCountry(country)}
                      onMouseLeave={() => setActiveCountry(null)}
                      onFocus={() => setActiveCountry(country)}
                      onBlur={() => setActiveCountry(null)}
                      aria-label={`${country.name}, ${country.region}`}
                    >
                      <span className={styles.flagRegionOverlay} />
                    </button>
                  );
                })}
              </div>

              <Image
                src="/images/lbc-logo-mark.png"
                alt=""
                fill
                sizes="500px"
                className={styles.logoOutline}
                aria-hidden="true"
              />
            </div>

            <div className={styles.activeCountryPanel}>
              <span className={styles.activeCountryLabel}>GLOBAL JURISDICTION</span>
              <div className={styles.activeCountryName}>
                {activeCountry?.name || "Explore Our Network"}
              </div>
              <div className={styles.activeCountryRegion}>
                {activeCountry
                  ? `${activeCountry.region}${activeCountry.detail ? ` · ${activeCountry.detail}` : ""}`
                  : "Hover over a flag"}
              </div>
            </div>
          </div>

          <div className={styles.globalPresenceContent}>
            <div className={styles.globalPresenceLabel}>
              <span />
              <p>GLOBAL OPERATIONAL NETWORK</p>
            </div>

            <h2>
              Local context.
              <br />
              <em>Cross-border perspective.</em>
            </h2>

            <p className={styles.globalPresenceDescription}>
              From our base in Mumbai, we support businesses navigating
              international counterparties, enforcement questions and
              strategic opportunities through a connected professional
              network.
            </p>

            <p className={styles.globalPresenceDescription}>
              International reach, matter-specific execution.
            </p>

            <div className={styles.globalStats}>
              <div className={styles.globalStat}>
                <strong>15+</strong>
                <span>JURISDICTIONS CONNECTED</span>
              </div>
              <div className={styles.globalStat}>
                <strong>5</strong>
                <span>GLOBAL REGIONS</span>
              </div>
            </div>

            <div className={styles.globalCountries}>
              <span className={styles.globalCountriesLabel}>
                OUR INTERNATIONAL NETWORK
              </span>
              <div className={styles.countryNames}>
                {internationalCountries.map((country) => (
                  <span className={styles.countryName} key={country}>
                    {country}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.globalRegionLine}>
              ASIA · MIDDLE EAST · EUROPE · NORTH AMERICA · AFRICA
            </div>

            <a href="/contact" className={styles.globalPresenceLink}>
              DISCUSS A CROSS-BORDER MATTER <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOUNDER MESSAGE */}
      <section className={styles.founderSection}>
        <div className={styles.sectionContainer}>
          <div className={styles.founderLayout}>
            <div className={styles.founderMonogram}>
              <Image
                src="/images/founder-jitendra-mali.png"
                alt="Jitendra Mali - Founder and CEO of Law Bridge Capital"
                fill
                sizes="140px"
                className={styles.founderImage}
              />
              <i />
            </div>

            <div className={styles.founderMessage}>
              <div className={styles.sectionEyebrow}>
                <span />
                A MESSAGE FROM OUR FOUNDER
              </div>

              <blockquote>
                “At the intersection of law, finance and ethics is where
                meaningful commercial progress begins.”
              </blockquote>

              <div className={styles.founderAttribution}>
                <strong>Jitendra Mali</strong>
                <span>Founder & CEO, Law Bridge Capital</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.finalCta}>
        <div className={styles.finalCtaBackground}>
          <div className={styles.finalCtaGrid} />
          <div className={styles.finalCtaGlow} />
        </div>

        <div className={styles.sectionContainer}>
          <div className={styles.finalCtaTop}>
            <div className={styles.sectionEyebrow}>
              <span />
              START WITH CLARITY
            </div>
            <span className={styles.finalCtaIndex}>LET'S BEGIN / 01</span>
          </div>

          <div className={styles.finalCtaContent}>
            <h2>
              Have a qualified claim
              <br />
              or a <em>critical commercial decision?</em>
            </h2>

            <div className={styles.finalCtaAside}>
              <p>
                Share the essential facts for a confidential preliminary
                discussion.
              </p>
              <a href="/contact#evaluation" className={styles.finalCtaButton}>
                REQUEST AN EVALUATION <span>↗</span>
              </a>
            </div>
          </div>

          <div className={styles.finalCtaFooter}>
            <span>LAW</span>
            <span>FINANCE</span>
            <span>INTELLIGENCE</span>
            <span>LAW BRIDGE CAPITAL</span>
          </div>
        </div>
      </section>

      <DisclaimerModal />
    </main>
  );
}