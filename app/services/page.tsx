"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./services.module.css";
import ContactCTA from "../../components/ContactCTA";

const services = [
  {
    number: "01",
    name: "Legal Process Funding",
    eyebrow: "CAPITAL FOR QUALIFIED CLAIMS",
    description:
      "Law Bridge Capital evaluates and funds eligible litigation, arbitration, insolvency, enforcement and commercial recovery matters through a disciplined, risk-led process.",
    detail:
      "Pursue legitimate recovery opportunities without allowing legal costs to become an unnecessary barrier.",
    link: "/services/legal-process-funding",
    linkLabel: "Explore Legal Process Funding",
    visual: "funding",
    keywords: ["Litigation", "Arbitration", "Recovery", "Enforcement"],
  },
  {
    number: "02",
    name: "Our Reports",
    eyebrow: "INTELLIGENCE BEFORE DECISIONS",
    description:
      "Access structured reports designed to bring greater clarity to business, financial, legal and recovery-related decisions. Each report is developed to help you understand the subject, identify relevant risks and evaluate the information that matters.",
    detail:
      "Get a clearer picture of the people, businesses and opportunities behind important decisions.",
    link: "/reports",
    linkLabel: "Explore Our Reports",
    visual: "reports",
    keywords: [
      "Due Diligence",
      "Respondent Intelligence",
      "Asset Intelligence",
      "Credit Intelligence",
    ],
  },
  {
    number: "03",
    name: "B.R.I.D.G.E.",
    eyebrow: "BUSINESS PROTECTION & GOVERNANCE",
    description:
      "A business protection service that helps companies strengthen commercial agreements, business policies, trade documentation and dispute escalation procedures.",
    detail:
      "Build stronger business systems with structured documentation, governance and preventive support.",
    link: "/services/business-protection-system",
    linkLabel: "Explore B.R.I.D.G.E.",
    visual: "bridge",
    keywords: [
      "Documentation",
      "Governance",
      "Compliance",
      "Risk Prevention",
    ],
  },
  {
    number: "04",
    name: "Insurance Claim Funding",
    eyebrow: "FUNDING FOR DISPUTED CLAIMS",
    description:
      "Law Bridge Capital extends legal process funding to eligible disputed insurance claims across sectors. Whether a claim has been rejected, remains unpaid or has been settled for a disputed amount, we assess the merits and can fund agreed legal expenses on a non-recourse basis.",
    detail:
      "Explore funding support for eligible insurance claims facing delays, disputes or rejection.",
    link: "/services/insurance-claim-funding",
    linkLabel: "Explore Insurance Claim Funding",
    visual: "insurance",
    keywords: [
      "Rejected Claims",
      "Delayed Claims",
      "Disputed Settlements",
      "Legal Expenses",
    ],
  },
];

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(0);
  const active = services[activeService];

  return (
    <main className={styles.servicesPage}>
      {/* HERO */}
      <section
        className={styles.hero}
        aria-labelledby="services-heading"
      >
        <div className={styles.heroImage} aria-hidden="true" />
        <div className={styles.heroOverlay} aria-hidden="true" />

        <div className={styles.heroContent}>
          <div className={styles.heroEyebrow}>
            <span className={styles.eyebrowLine} />
            <span>SERVICES / 01</span>
          </div>

          <h1 id="services-heading" className={styles.heroTitle}>
            Where law, capital
            <br />
            and <span>intelligence</span> meet.
          </h1>

          <p className={styles.heroDescription}>
            Law Bridge Capital brings together structured funding,
            strategic evaluation, business intelligence and protection
            frameworks to help clients navigate complex decisions with
            greater clarity.
          </p>

          <Link
            href="#service-explorer"
            className={styles.heroButton}
          >
            <span>Discover Our Services</span>
            <span className={styles.buttonArrow}>↘</span>
          </Link>
        </div>

        <div className={styles.heroFooter}>
          <span>STRUCTURED SOLUTIONS</span>
          <span className={styles.heroFooterLine} />
          <span>STRATEGIC OUTCOMES</span>
        </div>

        <div className={styles.heroIndex} aria-hidden="true">
          <span>01</span>
          <span className={styles.heroIndexDivider} />
          <span>04</span>
        </div>
      </section>

      {/* SERVICE EXPLORER */}
      <section
        id="service-explorer"
        className={styles.explorer}
        aria-labelledby="explorer-heading"
      >
        <div className={styles.explorerInner}>
          <div className={styles.explorerHeader}>
            <div className={styles.explorerHeadingGroup}>
              <span className={styles.sectionEyebrow}>
                WHAT WE BRING TO THE TABLE
              </span>

              <h2
                id="explorer-heading"
                className={styles.explorerHeading}
              >
                Solutions built around
                <br />
                <span>what matters.</span>
              </h2>
            </div>

            <p className={styles.explorerIntro}>
              Explore our services and discover how each capability
              supports stronger decisions, better preparedness and
              strategic progress.
            </p>
          </div>

          <div className={styles.explorerLayout}>
            {/* SERVICE SELECTOR */}
            <div className={styles.serviceSelector}>
              <span className={styles.selectorLabel}>
                SELECT A SERVICE
              </span>

              <div
                className={styles.serviceList}
                role="tablist"
                aria-label="Our services"
              >
                {services.map((service, index) => (
                  <button
                    key={service.number}
                    type="button"
                    role="tab"
                    id={`service-tab-${index}`}
                    aria-selected={activeService === index}
                    aria-controls="service-panel"
                    className={`${styles.serviceTab} ${
                      activeService === index
                        ? styles.serviceTabActive
                        : ""
                    }`}
                    onClick={() => setActiveService(index)}
                  >
                    <span className={styles.serviceNumber}>
                      {service.number}
                    </span>

                    <span className={styles.serviceTabName}>
                      {service.name}
                    </span>

                    <span
                      className={styles.serviceTabArrow}
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </button>
                ))}
              </div>

              <div className={styles.selectorFooter}>
                <span>FOUR CORE CAPABILITIES</span>
                <span>01 — 04</span>
              </div>
            </div>

            {/* ACTIVE SERVICE PANEL */}
            <div
              key={active.number}
              id="service-panel"
              role="tabpanel"
              aria-labelledby={`service-tab-${activeService}`}
              className={styles.servicePanel}
            >
              <div className={styles.panelTopline}>
                <span>{active.eyebrow}</span>
                <span className={styles.panelNumber}>
                  {active.number}
                </span>
              </div>

              <div
                className={`${styles.visualStage} ${
                  styles[active.visual]
                }`}
                aria-hidden="true"
              >
                {active.visual === "funding" && (
                  <div className={styles.fundingArt}>
                    <div className={styles.fundingFrame}>
                      <div className={styles.fundingFrameInner} />
                      <div className={styles.fundingPillar} />
                      <div className={styles.fundingBeam} />

                      <div className={styles.fundingCore}>
                        <span>LBC</span>
                        <small>CAPITAL</small>
                      </div>
                    </div>

                    <div className={styles.artCaption}>
                      STRUCTURED CAPITAL
                    </div>
                  </div>
                )}

                {active.visual === "reports" && (
                  <div className={styles.reportArt}>
                    <div className={styles.reportBack} />

                    <div className={styles.reportSheet}>
                      <div className={styles.reportBrand}>
                        LBC / INTELLIGENCE
                      </div>

                      <div className={styles.reportHeadingLine} />
                      <div className={styles.reportLine} />
                      <div className={styles.reportLineShort} />

                      <div className={styles.reportChart}>
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>

                      <div className={styles.reportBottomLine} />
                    </div>

                    <div className={styles.reportSeal}>R</div>

                    <div className={styles.artCaption}>
                      INFORMED PERSPECTIVE
                    </div>
                  </div>
                )}

                {active.visual === "bridge" && (
                  <div className={styles.bridgeArt}>
                    <div className={styles.bridgeSun} />
                    <div className={styles.bridgeDeck} />
                    <div className={styles.bridgeArch} />

                    <div
                      className={`${styles.bridgeCable} ${styles.cableOne}`}
                    />
                    <div
                      className={`${styles.bridgeCable} ${styles.cableTwo}`}
                    />
                    <div
                      className={`${styles.bridgeCable} ${styles.cableThree}`}
                    />
                    <div
                      className={`${styles.bridgeCable} ${styles.cableFour}`}
                    />

                    <div className={styles.artCaption}>
                      STRONGER FOUNDATIONS
                    </div>
                  </div>
                )}

                {active.visual === "insurance" && (
                  <div className={styles.insuranceArt}>
                    <div className={styles.insuranceOrbit} />

                    <div className={styles.insuranceShield}>
                      <div className={styles.shieldInner}>
                        <span className={styles.shieldCheck}>✓</span>
                      </div>
                    </div>

                    <div className={styles.insuranceRing} />

                    <div className={styles.artCaption}>
                      CLAIM SUPPORT
                    </div>
                  </div>
                )}
              </div>

              <div className={styles.panelContent}>
                <div className={styles.panelCopy}>
                  <h3>{active.name}</h3>

                  <p className={styles.panelDetail}>
                    {active.detail}
                  </p>

                  <p className={styles.panelDescription}>
                    {active.description}
                  </p>
                </div>

                <div className={styles.keywordRow}>
                  {active.keywords.map((keyword) => (
                    <span key={keyword}>{keyword}</span>
                  ))}
                </div>

                <Link
                  href={active.link}
                  className={styles.panelLink}
                >
                  <span>{active.linkLabel}</span>
                  <span className={styles.panelLinkArrow}>↗</span>
                </Link>
              </div>

              <div className={styles.panelCorner} aria-hidden="true">
                LBC
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTEGRATED APPROACH */}
      <section className={styles.approach}>
        <div className={styles.approachInner}>
          <div className={styles.approachVisual}>
            <div
              className={`${styles.approachOrbit} ${styles.orbitOne}`}
            />

            <div className={styles.approachCore}>
              <span>LBC</span>
              <small>STRATEGIC ECOSYSTEM</small>
            </div>

            <div
              className={`${styles.approachNode} ${styles.nodeOne}`}
            >
              <span>01</span>
              <small>FUNDING</small>
            </div>

            <div
              className={`${styles.approachNode} ${styles.nodeTwo}`}
            >
              <span>02</span>
              <small>INTELLIGENCE</small>
            </div>

            <div
              className={`${styles.approachNode} ${styles.nodeThree}`}
            >
              <span>03</span>
              <small>PROTECTION</small>
            </div>

            <div
              className={`${styles.approachNode} ${styles.nodeFour}`}
            >
              <span>04</span>
              <small>CLAIM SUPPORT</small>
            </div>
          </div>

          <div className={styles.approachContent}>
            <span className={styles.sectionEyebrow}>
              AN INTEGRATED APPROACH
            </span>

            <h2>
              Four capabilities.
              <br />
              <span>One strategic advantage.</span>
            </h2>

            <p>
              Our services are designed to work independently or as
              part of a broader strategic ecosystem.
            </p>

            <p>
              Together, they help businesses evaluate opportunities,
              manage uncertainty and protect long-term value through
              informed, structured decision-making.
            </p>

            <div className={styles.approachBottom}>
              <span>
                CONNECTED THINKING. CLEARER OUTCOMES.
              </span>
              <span className={styles.approachAccentLine} />
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </main>
  );
}