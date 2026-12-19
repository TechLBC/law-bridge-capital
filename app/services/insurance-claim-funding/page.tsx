
import Link from "next/link";
import styles from "./page.module.css";
import ContactCTA from "../../../components/ContactCTA";

const evaluationAreas = [
  {
    number: "01",
    title: "Business Profile Assessment",
    summary: "Establish the identity and operating profile of the business.",
    checks: [
      "Constitution of business",
      "Incorporation details",
      "Registered office verification",
      "GST profile analysis",
      "Business activity mapping",
      "Industry assessment",
    ],
  },
  {
    number: "02",
    title: "Credit Intelligence Assessment",
    summary: "Review available indicators of financial exposure and credit behaviour.",
    checks: [
      "Credit behaviour indicators",
      "Existing financial exposure",
      "Banking relationship assessment",
      "Repayment pattern observations",
      "Credit discipline indicators",
    ],
  },
  {
    number: "03",
    title: "Promoter & Management Intelligence",
    summary: "Understand the people and business associations behind the entity.",
    checks: [
      "Partner / Director profiling",
      "Commercial background review",
      "Credit behaviour assessment",
      "Business association indicators",
    ],
  },
  {
    number: "04",
    title: "GST & Compliance Intelligence",
    summary: "Review available registration, filing and compliance indicators.",
    checks: [
      "GST registration status",
      "Filing behaviour indicators",
      "Business activity classification",
      "Compliance observations",
    ],
  },
  {
    number: "05",
    title: "Litigation Intelligence",
    summary: "Identify relevant publicly available legal and dispute indicators.",
    checks: [
      "Civil litigation indicators",
      "Commercial dispute observations",
      "Insolvency-related signals",
      "Regulatory exposure indicators",
      "Public legal records review",
    ],
  },
  {
    number: "06",
    title: "Commercial Risk Evaluation",
    summary: "Bring the available findings together for practical business decisions.",
    checks: [
      "Counterparty reliability",
      "Trade credit suitability",
      "Exposure analysis",
      "Commercial conduct indicators",
      "Overall risk observations",
    ],
  },
];

const riskGrades = [
  {
    grade: "A+",
    score: "80–100",
    level: "Very Low Risk",
    recommendation: "Suitable for standard commercial engagement and credit extension.",
    tone: "veryLow",
  },
  {
    grade: "A",
    score: "70–79",
    level: "Low Risk",
    recommendation: "Commercially acceptable with standard safeguards.",
    tone: "low",
  },
  {
    grade: "B+",
    score: "60–69",
    level: "Moderate Risk",
    recommendation: "Credit may be extended with defined limits and monitoring.",
    tone: "moderate",
  },
  {
    grade: "B",
    score: "50–59",
    level: "Elevated Risk",
    recommendation: "Controlled exposure with tighter payment cycles.",
    tone: "elevated",
  },
  {
    grade: "C",
    score: "40–49",
    level: "High Risk",
    recommendation: "Advance payments or security instruments recommended.",
    tone: "high",
  },
  {
    grade: "D",
    score: "Below 40",
    level: "Severe Risk",
    recommendation: "Credit extension generally not recommended.",
    tone: "severe",
  },
];

const audiences = [
  {
    title: "Manufacturers",
    description: "Assess dealers, distributors, and buyers before extending credit.",
  },
  {
    title: "Traders & Wholesalers",
    description: "Evaluate customer credibility and payment reliability.",
  },
  {
    title: "Service Providers",
    description: "Review counterparties before large-value engagements.",
  },
  {
    title: "Exporters & Importers",
    description: "Conduct preliminary due diligence on international business partners.",
  },
  {
    title: "Chartered Accountants",
    description: "Support client onboarding and commercial risk assessment.",
  },
  {
    title: "Law Firms & Advocates",
    description: "Evaluate counterparties involved in commercial matters.",
  },
  {
    title: "NBFCs & Financial Institutions",
    description: "Strengthen preliminary credit and business evaluation.",
  },
  {
    title: "Investors & Strategic Partners",
    description: "Assess commercial credibility before entering partnerships.",
  },
];

const reportItems = [
  "Executive Summary",
  "Business Profile Assessment",
  "GST Intelligence Review",
  "Promoter Intelligence Assessment",
  "Credit Behaviour Indicators",
  "Litigation Intelligence Review",
  "Commercial Risk Observations",
  "BridgeScore™ Risk Grading",
  "Trade Credit Recommendations",
  "Exposure Management Guidance",
];

const benefits = [
  "Reduce bad debt exposure",
  "Strengthen customer onboarding",
  "Improve trade credit decisions",
  "Enhance vendor selection",
  "Support distributor appointments",
  "Minimize commercial risk",
  "Improve collection efficiency",
  "Strengthen recovery planning",
];

const useCases = [
  "Extending Trade Credit",
  "Appointing Dealers or Distributors",
  "Signing Supply Agreements",
  "Onboarding New Customers",
  "Entering Joint Ventures",
  "Issuing Purchase Orders",
  "Making Advance Payments",
  "Starting Long-Term Commercial Relationships",
  "Large Project Engagements",
];

const evaluatedItems = [
  "Business Credibility",
  "Credit Behaviour",
  "Promoter Intelligence",
  "GST & Compliance",
  "Litigation Exposure",
  "Commercial Risk",
  "Strategic Recommendations",
];

export default function BridgeScorePage() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero} aria-labelledby="bridgescore-title">
        <div className={styles.heroBackground} aria-hidden="true" />
        <div className={styles.heroContent}>
          <p className={styles.heroLabel}>LAW BRIDGE CAPITAL</p>
          <p className={styles.heroEyebrow}>COMMERCIAL RISK INTELLIGENCE · 03</p>

          <h1 id="bridgescore-title">
            BridgeScore™
            <br />
            <span>Credit Intelligence</span>
          </h1>

          <p className={styles.heroIntro}>
            Know Who You&apos;re Doing Business With Before You Commit.
            BridgeScore™ is Law Bridge Capital&apos;s Commercial Risk Intelligence
            and Business Trust Assessment Framework, helping organisations
            evaluate counterparties before extending credit, committing capital,
            or entering strategic business relationships.
          </p>

          <div className={styles.heroBottom}>
            <Link href="#why-bridgescore" className={styles.heroExplore}>
              EXPLORE BRIDGESCORE
              <span className={styles.heroLine} />
              <span className={styles.heroArrow} aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>

        <div className={styles.heroNumber} aria-hidden="true">03</div>
      </section>

      {/* WHY BRIDGESCORE */}
      <section className={`${styles.section} ${styles.overview}`} id="why-bridgescore">
        <div className={styles.overviewTop}>
          <p className={styles.sectionLabel}>01 / THE BUSINESS PROBLEM</p>
          <span className={styles.overviewRule} />
        </div>

        <div className={styles.overviewGrid}>
          <div className={styles.overviewHeading}>
            <h2>
              Better Decisions Begin With{" "}
              <span>Better Information.</span>
            </h2>
          </div>

          <div className={styles.overviewCopy}>
            <p className={styles.lead}>
              Every business relationship carries a degree of uncertainty.
            </p>
            <p>
              Extending credit, onboarding customers, appointing distributors,
              or entering commercial partnerships without proper due diligence
              can expose businesses to unnecessary financial and operational risk.
            </p>
            <p>
              BridgeScore™ helps organisations assess available business
              intelligence and make more informed decisions before valuable
              resources are committed.
            </p>
          </div>
        </div>

        <div className={styles.intelligenceStrip}>
          <div className={styles.stripIntro}>
            <span className={styles.stripKicker}>THE BRIDGESCORE APPROACH</span>
            <strong>Understand the counterparty before you commit.</strong>
          </div>
          <div className={styles.stripMetrics}>
            {[
              "Business Profile",
              "Credit Behaviour",
              "Promoter Intelligence",
              "GST & Compliance",
              "Litigation",
              "Commercial Risk",
            ].map((item, index) => (
              <div key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT IS BRIDGESCORE */}
      <section className={`${styles.section} ${styles.definition}`}>
        <div className={styles.sectionTopline}>
          <span className={styles.sectionNumber}>02</span>
          <span className={styles.sectionEyebrow}>THE SOLUTION</span>
        </div>

        <div className={styles.definitionGrid}>
          <div>
            <p className={styles.kicker}>WHAT IS BRIDGESCORE™?</p>
            <h2 className={styles.sectionTitle}>
              Commercial Intelligence Before{" "}
              <span>Business Decisions.</span>
            </h2>
          </div>

          <div className={styles.prose}>
            <p>
              BridgeScore™ is Law Bridge Capital&apos;s Commercial Risk
              Intelligence and Business Trust Assessment Framework. It evaluates
              business credibility, promoter background, credit behaviour,
              litigation exposure, compliance indicators, and overall commercial
              risk through a structured intelligence report.
            </p>
            <p>
              Unlike conventional credit checks, BridgeScore™ considers multiple
              dimensions of business reliability to support more informed
              commercial decision-making.
            </p>
          </div>
        </div>

        <div className={styles.evaluatesBlock}>
          <div className={styles.evaluatesHeading}>
            <span className={styles.miniLabel}>BRIDGESCORE™ EVALUATES</span>
            <h3>A broader view of business credibility.</h3>
          </div>

          <div className={styles.evaluatesList}>
            {evaluatedItems.map((item, index) => (
              <div className={styles.evaluatesItem} key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
                <span className={styles.check} aria-hidden="true">✓</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE SUPPORT */}
      <section className={`${styles.section} ${styles.audienceSection}`}>
        <div className={styles.sectionTopline}>
          <span className={styles.sectionNumber}>03</span>
          <span className={styles.sectionEyebrow}>WHO CAN BENEFIT</span>
        </div>

        <div className={styles.audienceHeader}>
          <div>
            <p className={styles.kicker}>WHO WE SUPPORT</p>
            <h2 className={styles.sectionTitle}>
              Stronger Intelligence for{" "}
              <span>Stronger Relationships.</span>
            </h2>
          </div>
          <p className={styles.prose}>
            BridgeScore™ supports businesses and professionals with structured
            commercial intelligence before critical business decisions are made.
          </p>
        </div>

        <div className={styles.audienceGrid}>
          {audiences.map((audience, index) => (
            <article className={styles.audienceCard} key={audience.title}>
              <div className={styles.cardTop}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.cardArrow} aria-hidden="true">↗</span>
              </div>
              <h3>{audience.title}</h3>
              <p>{audience.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* INTELLIGENCE FRAMEWORK */}
      <section className={`${styles.section} ${styles.frameworkSection}`}>
        <div className={styles.sectionTopline}>
          <span className={styles.sectionNumber}>04</span>
          <span className={styles.sectionEyebrow}>HOW WE EVALUATE BUSINESSES</span>
        </div>

        <div className={styles.frameworkHeader}>
          <div>
            <p className={styles.kicker}>OUR INTELLIGENCE FRAMEWORK</p>
            <h2 className={styles.sectionTitle}>
              Multiple Dimensions.{" "}
              <span>A More Complete Picture.</span>
            </h2>
          </div>
          <p className={styles.prose}>
            BridgeScore™ brings together legal, financial, operational, and
            commercial indicators to provide a structured view of business
            credibility and potential risk exposure.
          </p>
        </div>

        <div className={styles.frameworkGrid}>
          {evaluationAreas.map((area) => (
            <article className={styles.frameworkCard} key={area.number}>
              <div className={styles.frameworkCardTop}>
                <span className={styles.frameworkNumber}>{area.number}</span>
                <span className={styles.cardArrow} aria-hidden="true">↗</span>
              </div>
              <h3>{area.title}</h3>
              <p className={styles.dimensionSummary}>{area.summary}</p>
              <ul>
                {area.checks.map((check) => (
                  <li key={check}>
                    <span aria-hidden="true">—</span>
                    {check}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className={styles.frameworkFootnote}>
          Assessment scope and findings depend on the information and records
          available for review.
        </p>
      </section>

      {/* RISK GRADING */}
      <section className={`${styles.section} ${styles.gradingSection}`}>
        <div className={styles.sectionTopline}>
          <span className={styles.sectionNumber}>05</span>
          <span className={styles.sectionEyebrow}>RISK CLASSIFICATION</span>
        </div>

        <div className={styles.gradingHeader}>
          <div>
            <p className={styles.kicker}>BRIDGESCORE™ RISK GRADING</p>
            <h2 className={styles.sectionTitle}>
              Structured Risk Ratings for{" "}
              <span>Better Decisions.</span>
            </h2>
          </div>
          <p className={styles.prose}>
            BridgeScore™ risk grades present assessment findings in a structured
            format to support commercial and credit decisions.
          </p>
        </div>

        <div className={styles.gradingPanel}>
          <div className={styles.gradingPanelHead}>
            <div>
              <span className={styles.panelEyebrow}>RISK CLASSIFICATION</span>
              <h3>Understanding the grades</h3>
            </div>
            <span className={styles.scoreScale}>ILLUSTRATIVE SCALE</span>
          </div>

          {riskGrades.map((item) => (
            <div className={styles.gradeRow} key={item.grade}>
              <span className={`${styles.gradeBadge} ${styles[item.tone as keyof typeof styles]}`}>
                {item.grade}
              </span>
              <strong className={styles.gradeScore}>{item.score}</strong>
              <strong className={styles.gradeLevel}>{item.level}</strong>
              <p className={styles.gradeAction}>{item.recommendation}</p>
            </div>
          ))}

          <p className={styles.gradeDisclaimer}>
            The grades and score bands displayed here are illustrative. Confirm
            the official BridgeScore™ scoring methodology and thresholds before
            publishing them as formal assessment criteria.
          </p>
        </div>
      </section>

      {/* REPORT DELIVERABLES */}
      <section className={`${styles.section} ${styles.reportSection}`}>
        <div className={styles.sectionTopline}>
          <span className={styles.sectionNumber}>06</span>
          <span className={styles.sectionEyebrow}>REPORT DELIVERABLES</span>
        </div>

        <div className={styles.reportGrid}>
          <div className={styles.reportCopy}>
            <p className={styles.kicker}>WHAT YOU’LL RECEIVE</p>
            <h2 className={styles.sectionTitle}>
              Actionable Intelligence.{" "}
              <span>Practical Recommendations.</span>
            </h2>
            <p className={styles.prose}>
              Every BridgeScore™ assessment is designed to bring relevant
              findings together in a structured intelligence report that
              supports commercial and credit decisions.
            </p>
            <Link href="/contact" className={styles.textLink}>
              Request an assessment <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className={styles.reportCard}>
            <div className={styles.reportCardTop}>
              <div className={styles.reportSymbol} aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div>
                <span className={styles.reportOverline}>LAW BRIDGE CAPITAL</span>
                <h3>BridgeScore™</h3>
                <p>Commercial Intelligence Report</p>
              </div>
              <span className={styles.reportIndex}>BS / 03</span>
            </div>

            <div className={styles.reportDivider} />
            <p className={styles.reportContentsLabel}>THE REPORT INCLUDES</p>

            <ul className={styles.reportItems}>
              {reportItems.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                  <span className={styles.reportCheck} aria-hidden="true">✓</span>
                </li>
              ))}
            </ul>

            <div className={styles.reportFooter}>
              <span>STRUCTURED EVALUATION</span>
              <span>CLIENT REPORT</span>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className={`${styles.section} ${styles.whySection}`}>
        <div className={styles.sectionTopline}>
          <span className={styles.sectionNumber}>07</span>
          <span className={styles.sectionEyebrow}>WHY CHOOSE BRIDGESCORE™</span>
        </div>

        <div className={styles.whyGrid}>
          <div>
            <p className={styles.kicker}>BEYOND TRADITIONAL CREDIT CHECKS</p>
            <h2 className={styles.sectionTitle}>
              See More Than the{" "}
              <span>Numbers.</span>
            </h2>
          </div>
          <div className={styles.prose}>
            <p>
              Traditional credit reports may focus primarily on payment history
              and financial indicators. BridgeScore™ combines business
              verification, commercial intelligence, credit behaviour,
              litigation insights, and risk analysis for a broader view of
              business credibility.
            </p>
          </div>
        </div>

        <div className={styles.benefitsPanel}>
          <div className={styles.benefitsHeading}>
            <span className={styles.miniLabel}>BRIDGESCORE™ HELPS YOU</span>
            <h3>Make better-informed business decisions.</h3>
          </div>

          <div className={styles.benefitsGrid}>
            {benefits.map((benefit, index) => (
              <div className={styles.benefitItem} key={benefit}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{benefit}</p>
                <span className={styles.check} aria-hidden="true">✓</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRACTICAL APPLICATIONS */}
      <section className={`${styles.section} ${styles.useCasesSection}`}>
        <div className={styles.sectionTopline}>
          <span className={styles.sectionNumber}>08</span>
          <span className={styles.sectionEyebrow}>PRACTICAL APPLICATIONS</span>
        </div>

        <div className={styles.useCasesGrid}>
          <div>
            <p className={styles.kicker}>WHEN SHOULD YOU USE BRIDGESCORE™?</p>
            <h2 className={styles.sectionTitle}>
              Evaluate <span>Before You Commit.</span>
            </h2>
            <p className={styles.prose}>
              Gain structured intelligence before entering a commercial
              relationship or committing business resources.
            </p>
          </div>

          <div className={styles.useCaseList}>
            {useCases.map((useCase, index) => (
              <div className={styles.useCaseItem} key={useCase}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{useCase}</p>
                <span aria-hidden="true">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.finalCta}>
        <div className={styles.finalCtaInner}>
          <p className={styles.kicker}>BRIDGESCORE™ CREDIT INTELLIGENCE</p>
          <h2>
            Better Information.
            <br />
            <span>Better Decisions. Better Business.</span>
          </h2>
          <p>
            Gain structured intelligence into your counterparties before
            extending credit, committing capital, or entering long-term
            commercial relationships.
          </p>
          <Link href="/request-evaluation" className={styles.ctaButton}>
            Request Your BridgeScore™ Assessment
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <span className={styles.ctaDecoration} aria-hidden="true">BS</span>
      </section>

      <ContactCTA />
    </main>
  );
}
