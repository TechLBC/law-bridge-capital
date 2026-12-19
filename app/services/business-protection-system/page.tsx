
import Link from "next/link";
import styles from "./page.module.css";

const framework = [
  {
    number: "01",
    title: "Commercial Documentation & Contract Management",
    description:
      "Well-structured agreements create stronger commercial relationships and improve contractual enforceability.",
    items: [
      "Vendor & Supply Agreements",
      "Distribution Agreements",
      "Franchise Agreements",
      "Employment & Consultancy Contracts",
      "Service Agreements",
      "Joint Venture Agreements",
      "Non-Disclosure Agreements",
      "Memorandums of Understanding",
      "Settlement Agreements",
      "Industry-Specific Commercial Contracts",
    ],
  },
  {
    number: "02",
    title: "Governance Policies & Corporate Frameworks",
    description:
      "Strong internal policies help businesses operate with consistency, accountability, and regulatory readiness.",
    items: [
      "Website Terms & Conditions",
      "Privacy Policies",
      "Cookie Policies",
      "Refund Policies",
      "Vendor Management Policies",
      "Employee Policies",
      "Internal Governance Frameworks",
      "Compliance Manuals",
      "Operating Protocols",
    ],
  },
  {
    number: "03",
    title: "Commercial Documentation & Trade Process Management",
    description:
      "Clear business documentation strengthens enforceability, improves transactional clarity, and minimizes commercial disputes.",
    items: [
      "Quotations",
      "Purchase Orders",
      "Work Orders",
      "Proforma Invoices",
      "Tax Invoices",
      "Delivery Challans",
      "Debit & Credit Notes",
      "Payment Frameworks",
      "Commercial Terms & Conditions",
    ],
  },
  {
    number: "04",
    title: "Dispute Prevention & Resolution Support",
    description:
      "Structured dispute management enables businesses to identify risks early and resolve issues before they escalate.",
    items: [
      "Internal Dispute Frameworks",
      "Recovery Strategy",
      "Claim Assessment",
      "Settlement Support",
      "Commercial Negotiation",
      "Mediation & Conciliation",
      "Online Dispute Resolution",
      "Documentation Assessment",
      "Debt Recovery Coordination",
      "Resolution Monitoring",
      "Pre-Litigation Support",
    ],
  },
];

const protectionPrinciples = [
  {
    number: "01",
    title: "Integrated Business Support",
    description:
      "Connecting documentation, governance, compliance, and advisory within a coordinated framework.",
  },
  {
    number: "02",
    title: "Preventive Risk Management",
    description:
      "Identifying vulnerabilities early and strengthening processes before they become larger problems.",
  },
  {
    number: "03",
    title: "Commercially Driven Solutions",
    description:
      "Structuring practical support around the realities of business operations and commercial relationships.",
  },
  {
    number: "04",
    title: "Documentation Excellence",
    description:
      "Improving the clarity, consistency, and structure of the documents that support business transactions.",
  },
  {
    number: "05",
    title: "Business Intelligence",
    description:
      "Bringing a more informed perspective to business risks, relationships, and strategic decisions.",
  },
  {
    number: "06",
    title: "Long-Term Strategic Partnership",
    description:
      "Supporting stronger governance and business resilience as organisations evolve and grow.",
  },
];

const industries = [
  "Manufacturers",
  "Traders & Distributors",
  "Exporters & Importers",
  "Infrastructure & Construction",
  "MSMEs & Family-Owned Businesses",
  "Startups & Emerging Enterprises",
  "Professional Service Firms",
  "Corporate Organisations",
];

export default function BusinessProtectionSystemPage() {
  return (
    <main className={styles.page}>
      {/* =========================================
          HERO
      ========================================= */}
      <section className={styles.hero}>
        <div className={styles.heroBackground} aria-hidden="true" />
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />

        <div className={styles.heroContent}>
          <p className={styles.heroLabel}>SERVICES / 04</p>
          <p className={styles.heroEyebrow}>LAW BRIDGE CAPITAL</p>

          <h1>
            Business
            <br />
            Protection <span>System™.</span>
          </h1>

          <p className={styles.heroIntro}>
            Strong businesses are built on strong systems. Strengthen
            governance, improve compliance, reduce business risk, and
            protect long-term value through structured frameworks and
            strategic advisory.
          </p>

          <Link href="#protection-framework" className={styles.heroLink}>
            <span>EXPLORE THE FRAMEWORK</span>
            <span className={styles.heroLinkLine} />
            <span className={styles.heroLinkArrow} aria-hidden="true">
              ↓
            </span>
          </Link>
        </div>

        <div className={styles.heroNumber} aria-hidden="true">
          04
        </div>

        <div className={styles.heroSideNote} aria-hidden="true">
          GOVERNANCE / COMPLIANCE / RESILIENCE
        </div>
      </section>

      {/* =========================================
          WHY BUSINESS PROTECTION
      ========================================= */}
      <section className={styles.problemSection} id="why-protection">
        <div className={styles.sectionContainer}>
          <div className={styles.sectionTopline}>
            <span className={styles.sectionIndex}>01 / THE CHALLENGE</span>
            <span className={styles.sectionRule} />
            <span className={styles.sectionKicker}>WHY BUSINESS PROTECTION</span>
          </div>

          <div className={styles.problemLayout}>
            <div className={styles.problemHeading}>
              <h2>
                Prevention is
                <br />
                always better
                <br />
                than <span>resolution.</span>
              </h2>
            </div>

            <div className={styles.problemCopy}>
              <p className={styles.lead}>
                Many business problems begin long before they become
                formal disputes.
              </p>

              <p>
                Payment defaults, compliance failures, and operational
                disruptions can develop from weak documentation,
                inconsistent processes, and inadequate governance.
              </p>

              <p>
                The Business Protection System™ helps organisations
                establish stronger governance frameworks that reduce
                risk, improve accountability, and strengthen long-term
                business resilience.
              </p>

              <div className={styles.problemCallout}>
                <span className={styles.calloutMark}>“</span>
                <p>
                  Build stronger systems before bigger problems arise.
                </p>
              </div>
            </div>
          </div>

          <div className={styles.riskStrip}>
            <div>
              <span className={styles.riskNumber}>01</span>
              <span>Weak documentation</span>
            </div>
            <div>
              <span className={styles.riskNumber}>02</span>
              <span>Inconsistent processes</span>
            </div>
            <div>
              <span className={styles.riskNumber}>03</span>
              <span>Governance gaps</span>
            </div>
            <div>
              <span className={styles.riskNumber}>04</span>
              <span>Avoidable disputes</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          WHAT IS THE SYSTEM
      ========================================= */}
      <section className={styles.overviewSection}>
        <div className={styles.overviewPattern} aria-hidden="true" />

        <div className={styles.overviewContainer}>
          <div className={styles.overviewLeft}>
            <p className={styles.lightEyebrow}>A PROACTIVE FRAMEWORK</p>

            <h2>
              Protection
              <br />
              by <span>design.</span>
            </h2>

            <p className={styles.overviewStatement}>
              A proactive framework for governance, compliance, and
              business protection.
            </p>
          </div>

          <div className={styles.overviewRight}>
            <p>
              The Business Protection System™ is Law Bridge Capital’s
              integrated governance and business protection framework
              designed to help organisations strengthen documentation,
              improve compliance, manage operational risk, and prevent
              commercial disputes before they arise.
            </p>

            <p>
              Rather than reacting to problems after they occur, we help
              businesses establish structured systems that support
              stability, continuity, and sustainable growth.
            </p>

            <div className={styles.frameworkTags}>
              {[
                "Commercial Documentation & Contracts",
                "Governance Frameworks",
                "Compliance Support",
                "Risk Management",
                "Trade Documentation",
                "Dispute Prevention",
                "Strategic Advisory",
              ].map((item) => (
                <span key={item} className={styles.frameworkTag}>
                  <span aria-hidden="true">↗</span>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          INTEGRATED SERVICE FRAMEWORK
      ========================================= */}
      <section
        className={styles.frameworkSection}
        id="protection-framework"
      >
        <div className={styles.sectionContainer}>
          <div className={styles.sectionTopline}>
            <span className={styles.sectionIndex}>02 / THE FRAMEWORK</span>
            <span className={styles.sectionRule} />
            <span className={styles.sectionKicker}>INTEGRATED SERVICES</span>
          </div>

          <div className={styles.frameworkHeader}>
            <div>
              <p className={styles.sectionEyebrow}>
                OUR INTEGRATED SERVICE FRAMEWORK
              </p>
              <h2>
                Strengthening every
                <br />
                layer of <span>protection.</span>
              </h2>
            </div>

            <p className={styles.frameworkHeaderCopy}>
              Four connected areas of support designed to bring greater
              structure, clarity, and resilience to everyday business
              operations.
            </p>
          </div>

          <div className={styles.frameworkList}>
            {framework.map((item) => (
              <article className={styles.frameworkCard} key={item.number}>
                <div className={styles.frameworkCardTop}>
                  <span className={styles.frameworkNumber}>
                    {item.number}
                  </span>
                  <span className={styles.frameworkArrow} aria-hidden="true">
                    ↗
                  </span>
                </div>

                <div className={styles.frameworkCardBody}>
                  <h3>{item.title}</h3>
                  <p className={styles.frameworkDescription}>
                    {item.description}
                  </p>

                  <div className={styles.supportLabel}>SUPPORT INCLUDES</div>

                  <ul className={styles.supportList}>
                    {item.items.map((support) => (
                      <li key={support}>
                        <span aria-hidden="true" />
                        {support}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          WHY LAW BRIDGE CAPITAL
      ========================================= */}
      <section className={styles.whySection}>
        <div className={styles.sectionContainer}>
          <div className={styles.sectionTopline}>
            <span className={styles.sectionIndex}>03 / OUR APPROACH</span>
            <span className={styles.sectionRule} />
            <span className={styles.sectionKicker}>WHY LAW BRIDGE CAPITAL</span>
          </div>

          <div className={styles.whyHeader}>
            <h2>
              Governance that protects
              <br />
              long-term <span>business value.</span>
            </h2>

            <p>
              Our Business Protection System™ combines governance,
              compliance, documentation, and strategic advisory to help
              businesses reduce risk before it affects operations.
            </p>
          </div>

          <div className={styles.principlesGrid}>
            {protectionPrinciples.map((principle) => (
              <article
                className={styles.principleCard}
                key={principle.number}
              >
                <span className={styles.principleNumber}>
                  {principle.number}
                </span>
                <span className={styles.principleArrow} aria-hidden="true">
                  ↗
                </span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          WHO WE SUPPORT
      ========================================= */}
      <section className={styles.audienceSection} id="who-we-support">
        <div className={styles.audienceContainer}>
          <div className={styles.audienceIntro}>
            <p className={styles.sectionEyebrow}>WHO WE SUPPORT</p>

            <h2>
              Stronger systems.
              <br />
              <span>Stronger businesses.</span>
            </h2>

            <p>
              Designed for organisations seeking stronger governance,
              improved compliance, and long-term operational resilience.
            </p>

            <Link href="/request-evaluation" className={styles.audienceLink}>
              DISCUSS YOUR REQUIREMENTS <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className={styles.industryList}>
            {industries.map((industry, index) => (
              <div className={styles.industryItem} key={industry}>
                <span className={styles.industryNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.industryName}>{industry}</span>
                <span className={styles.industryArrow} aria-hidden="true">
                  ↗
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          FINAL CTA
      ========================================= */}
      <section className={styles.finalCta}>
        <div className={styles.ctaGrid} aria-hidden="true" />
        <div className={styles.ctaGlow} aria-hidden="true" />

        <div className={styles.ctaContainer}>
          <p className={styles.ctaEyebrow}>THE NEXT STEP</p>

          <h2>
            Protect your business.
            <br />
            <span>Strengthen your governance.</span>
          </h2>

          <div className={styles.ctaBottom}>
            <p>
              Build a stronger business through structured governance,
              disciplined documentation, proactive compliance, and
              practical risk management.
            </p>

            <Link href="/request-evaluation" className={styles.ctaButton}>
              <span>STRENGTHEN YOUR BUSINESS FRAMEWORK</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className={styles.ctaFooter}>
            <span>LAW BRIDGE CAPITAL</span>
            <span>BUSINESS PROTECTION SYSTEM™</span>
            <span>04 / 04</span>
          </div>
        </div>
      </section>
    </main>
  );
}
