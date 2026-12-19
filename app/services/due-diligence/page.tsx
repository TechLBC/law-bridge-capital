"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import "./due-diligence.css";

const assessmentTabs = [
  {
    number: "01",
    title: "Claim Assessment",
    eyebrow: "LEGAL FOUNDATION",
    description:
      "Before pursuing a matter, we examine whether the underlying claim has a sustainable legal foundation and whether the available rights can realistically be enforced.",
    points: [
      "Nature of dispute",
      "Cause of action",
      "Legal sustainability",
      "Limitation status",
      "Contractual rights",
    ],
    image: "/images/due-diligence-claim.jpg",
  },

  {
    number: "02",
    title: "Documentary Assessment",
    eyebrow: "THE EVIDENCE",
    description:
      "Strong claims depend on strong documentation. We review the available records and identify evidence gaps that could affect the strength of a matter.",
    points: [
      "Invoice verification",
      "Agreements & contracts",
      "Purchase orders",
      "Correspondence review",
      "Evidence gap identification",
    ],
    image: "/images/due-diligence-documents.jpg",
  },

  {
    number: "03",
    title: "Respondent Intelligence",
    eyebrow: "WHO YOU ARE DEALING WITH",
    description:
      "A successful claim is only one part of the picture. We assess the counterparty's business profile, financial capacity and indicators relevant to recovery.",
    points: [
      "Business profile",
      "Financial capacity",
      "Creditworthiness indicators",
      "Asset visibility",
      "Corporate structure",
    ],
    image: "/images/due-diligence-respondent.jpg",
  },

  {
    number: "04",
    title: "Litigation Intelligence",
    eyebrow: "THE WIDER CONTEXT",
    description:
      "Existing disputes, historical matters and regulatory or insolvency indicators can significantly affect the strategic path ahead.",
    points: [
      "Existing litigation",
      "Historical disputes",
      "Insolvency indicators",
      "Regulatory actions",
      "Enforcement exposure",
    ],
    image: "/images/due-diligence-litigation.jpg",
  },

  {
    number: "05",
    title: "Recovery Feasibility",
    eyebrow: "CAN RECOVERY ACTUALLY HAPPEN?",
    description:
      "We look beyond the existence of a claim and examine whether recovery is commercially practical, proportionate and worth pursuing.",
    points: [
      "Probability of recovery",
      "Settlement potential",
      "Commercial practicality",
      "Cost-benefit analysis",
      "Enforcement complexity",
    ],
    image: "/images/due-diligence-recovery.jpg",
  },

  {
    number: "06",
    title: "Strategic Resolution",
    eyebrow: "THE WAY FORWARD",
    description:
      "The final question is not simply whether to proceed, but how. We map the potential strategic pathways available to the matter.",
    points: [
      "Negotiation strategy",
      "Mediation opportunities",
      "Commercial recovery route",
      "Litigation pathway",
      "Arbitration pathway",
      "Insolvency options",
    ],
    image: "/images/due-diligence-strategy.jpg",
  },
];

const audiences = [
  {
    number: "01",
    title: "Businesses & MSMEs",
    description:
      "Evaluate recovery prospects before committing resources to legal action.",
  },

  {
    number: "02",
    title: "Law Firms & Advocates",
    description:
      "Strengthen litigation strategy through structured intelligence.",
  },

  {
    number: "03",
    title: "Corporate Legal Teams",
    description:
      "Improve dispute management and support better legal budgeting decisions.",
  },

  {
    number: "04",
    title: "Insolvency Professionals",
    description:
      "Assess debtor viability and identify potential recovery opportunities.",
  },

  {
    number: "05",
    title: "Arbitration Practitioners",
    description:
      "Evaluate enforcement prospects and settlement opportunities before proceeding.",
  },

  {
    number: "06",
    title: "Investors & Funders",
    description:
      "Support investment and funding decisions through structured risk assessment.",
  },
];

const reportItems = [
  "Executive Case Summary",
  "Claim Evaluation",
  "Respondent Due Diligence",
  "Financial & Creditworthiness Review",
  "Documentary Review",
  "Litigation Intelligence Summary",
  "Risk Matrix",
  "Settlement Probability Assessment",
  "Recovery Feasibility Assessment",
  "Strategic Resolution Roadmap",
  "Funding Suitability Assessment",
  "Final Recommendation",
];

const applications = [
  "Filing a Recovery Suit",
  "Invoking Arbitration",
  "Initiating Insolvency Proceedings",
  "Funding a Legal Matter",
  "Entering Settlement Discussions",
  "Purchasing Distressed Claims",
  "Accepting Large Commercial Exposure",
];

export default function DueDiligencePage() {
  const [activeTab, setActiveTab] = useState(0);

  const activeAssessment = assessmentTabs[activeTab];

  return (
    <main className="due-diligence-page">

      {/* =========================================================
            HERO
        ========================================================= */}

        <section className="service-detail-hero due-diligence-hero">

        {/* BACKGROUND IMAGE */}
        <div className="service-detail-hero-bg due-diligence-hero-bg" />


        {/* HERO CONTENT */}
        <div className="service-detail-hero-content">

            <p className="service-detail-label">
            SERVICE 02
            </p>


            <p className="service-detail-eyebrow">
            DUE DILIGENCE & UNDERWRITING
            </p>


            <h1>
            Clarity before
            <br />

            every <span>decision.</span>
            </h1>


            <p className="service-detail-intro">
            Make important decisions with greater confidence.
            Our due diligence and underwriting process helps
            you understand the details, assess potential risks,
            and move forward with a clearer perspective.
            </p>


            <div className="service-detail-hero-bottom">

            <div className="service-detail-line" />

            <span>
                LOOK DEEPER. DECIDE WITH CONFIDENCE.
            </span>

            <span className="service-detail-arrow">
                ↓
            </span>

            </div>

        </div>


        {/* BACKGROUND SERVICE NUMBER */}
        <div className="service-detail-number">
            02
        </div>

        </section>



      {/* =====================================================
          CLIENT PROBLEM
      ===================================================== */}

      <section className="dd-problem">

        <div className="dd-problem-container">

          <div className="dd-problem-label">

            <span>
              01
            </span>

            <p>
              THE CLIENT'S QUESTION
            </p>

          </div>


          <div className="dd-problem-content">

            <div className="dd-problem-heading">

              <p className="section-label">
                WHY EVALUATION MATTERS
              </p>


              <h2>
                A strong claim
                <br />

                isn't always
                <br />

                <span>
                  worth pursuing.
                </span>
              </h2>

            </div>


            <div className="dd-problem-copy">

              <p>
                A dispute may appear legally strong while still
                presenting significant challenges around recovery,
                enforcement, financial exposure, or commercial
                practicality.
              </p>


              <p>
                Before valuable time and resources are committed,
                the important question is not simply
                <strong>
                  "Can we pursue this?"
                </strong>
                but
                <strong>
                  "Should we?"
                </strong>
              </p>


              <div className="dd-question">

                <span>
                  ?
                </span>

                <p>
                  WHAT DO YOU ACTUALLY NEED
                  TO KNOW BEFORE YOU ACT?
                </p>

              </div>

            </div>

          </div>


          <div className="dd-problem-visual">

            <div className="dd-decision-map">

              <div className="dd-decision-center">
                DECISION
              </div>


              <div className="dd-decision-item dd-decision-legal">
                <span />
                LEGAL MERIT
              </div>


              <div className="dd-decision-item dd-decision-documents">
                <span />
                DOCUMENTS
              </div>


              <div className="dd-decision-item dd-decision-financial">
                <span />
                FINANCIAL CAPACITY
              </div>


              <div className="dd-decision-item dd-decision-recovery">
                <span />
                RECOVERY
              </div>


              <div className="dd-decision-item dd-decision-strategy">
                <span />
                STRATEGY
              </div>


              <svg
                className="dd-decision-lines"
                viewBox="0 0 1000 420"
                preserveAspectRatio="none"
              >

                <line
                  x1="500"
                  y1="210"
                  x2="200"
                  y2="80"
                />

                <line
                  x1="500"
                  y1="210"
                  x2="800"
                  y2="80"
                />

                <line
                  x1="500"
                  y1="210"
                  x2="130"
                  y2="290"
                />

                <line
                  x1="500"
                  y1="210"
                  x2="860"
                  y2="300"
                />

                <line
                  x1="500"
                  y1="210"
                  x2="500"
                  y2="400"
                />

              </svg>

            </div>

          </div>

        </div>

      </section>



      {/* =====================================================
          WHAT WE DO
      ===================================================== */}

      <section className="dd-overview">

        <div className="dd-overview-container">

          <div className="dd-overview-image">

            {/* ADD IMAGE HERE */}

            <Image
              src="/images/due-diligence-overview.jpg"
              alt="Strategic assessment"
              fill
            />


            <div className="dd-overview-image-overlay" />


            <div className="dd-overview-image-number">
              02
            </div>

          </div>


          <div className="dd-overview-content">

            <p className="section-label">
              THE SERVICE
            </p>


            <h2>
              Intelligence
              <br />

              before
              <br />

              <span>
                commitment.
              </span>
            </h2>


            <p className="dd-overview-lead">
              Underwriting & Due Diligence is a comprehensive legal,
              financial, commercial, and strategic assessment designed
              to evaluate a matter before significant decisions are made.
            </p>


            <p>
              The objective is not simply to determine whether a claim
              exists, but whether pursuing it is commercially viable
              and strategically worthwhile.
            </p>


            <div className="dd-overview-tags">

              {[
                "LEGAL MERIT",
                "DOCUMENTARY STRENGTH",
                "LIMITATION ANALYSIS",
                "FINANCIAL CAPACITY",
                "RECOVERY FEASIBILITY",
                "LITIGATION EXPOSURE",
                "SETTLEMENT PROBABILITY",
                "ENFORCEMENT RISK",
                "COMMERCIAL VIABILITY",
                "STRATEGIC OPTIONS",
              ].map((item) => (

                <span key={item}>
                  {item}
                </span>

              ))}

            </div>

          </div>

        </div>

      </section>



      {/* =====================================================
          WHO WE SUPPORT
      ===================================================== */}

      <section className="dd-audience">

        <div className="dd-audience-container">

          <div className="dd-audience-header">

            <div>

              <p className="section-label">
                WHO WE SUPPORT
              </p>


              <h2>
                Different clients.
                <br />

                <span>
                  Better decisions.
                </span>
              </h2>

            </div>


            <p>
              Independent intelligence designed to support critical
              legal and commercial decisions across every stage
              of recovery.
            </p>

          </div>


          <div className="dd-audience-grid">

            {audiences.map((audience) => (

              <article
                className="dd-audience-card"
                key={audience.number}
              >

                <div className="dd-audience-card-top">

                  <span>
                    {audience.number}
                  </span>


                  <div className="dd-audience-plus">
                    +
                  </div>

                </div>


                <div className="dd-audience-card-content">

                  <h3>
                    {audience.title}
                  </h3>


                  <p>
                    {audience.description}
                  </p>

                </div>


                <div className="dd-audience-card-line" />

              </article>

            ))}

          </div>

        </div>

      </section>



      {/* =====================================================
          INTERACTIVE ASSESSMENT FRAMEWORK
      ===================================================== */}

      <section
        id="assessment"
        className="dd-framework"
      >

        <div className="dd-framework-container">

          <div className="dd-framework-header">

            <div>

              <p className="section-label">
                THE EVALUATION FRAMEWORK
              </p>


              <h2>
                Look beneath
                <br />

                the
                <span>
                  surface.
                </span>
              </h2>

            </div>


            <p>
              Every matter undergoes a multi-layer assessment covering
              legal, financial, operational and strategic considerations.
            </p>

          </div>


          <div className="dd-framework-layout">

            {/* TABS */}

            <div className="dd-framework-tabs">

              {assessmentTabs.map((tab, index) => (

                <button
                  type="button"
                  key={tab.number}
                  onClick={() => setActiveTab(index)}
                  className={
                    activeTab === index
                      ? "dd-framework-tab active"
                      : "dd-framework-tab"
                  }
                >

                  <span className="dd-framework-tab-number">
                    {tab.number}
                  </span>


                  <span className="dd-framework-tab-title">
                    {tab.title}
                  </span>


                  <span className="dd-framework-tab-arrow">
                    ↗
                  </span>

                </button>

              ))}

            </div>


            {/* ACTIVE CONTENT */}

            <div className="dd-framework-panel">

              <div className="dd-framework-panel-image">

                <Image
                  src={activeAssessment.image}
                  alt={activeAssessment.title}
                  fill
                />


                <div className="dd-framework-panel-overlay" />

              </div>


              <div className="dd-framework-panel-content">

                <div className="dd-framework-panel-top">

                  <span>
                    {activeAssessment.number}
                  </span>


                  <p>
                    {activeAssessment.eyebrow}
                  </p>

                </div>


                <h3>
                  {activeAssessment.title}
                </h3>


                <p className="dd-framework-panel-description">
                  {activeAssessment.description}
                </p>


                <div className="dd-framework-points">

                  {activeAssessment.points.map((point) => (

                    <div
                      key={point}
                      className="dd-framework-point"
                    >

                      <span />

                      {point}

                    </div>

                  ))}

                </div>

              </div>

            </div>

          </div>


          <div className="dd-framework-footer">

            <span />

            <p>
              EVERY RECOMMENDATION IS SUPPORTED BY
              STRUCTURED ANALYSIS — NOT ASSUMPTIONS.
            </p>

          </div>

        </div>

      </section>



      {/* =====================================================
          WHAT CLIENT RECEIVES
      ===================================================== */}

      <section className="dd-report">

        <div className="dd-report-container">

          <div className="dd-report-header">

            <p className="section-label">
              WHAT YOU'LL RECEIVE
            </p>


            <h2>
              Not just an
              <br />

              opinion.
              <br />

              <span>
                A decision framework.
              </span>
            </h2>


            <p>
              Every assessment concludes with a comprehensive
              intelligence report designed to support informed
              legal and commercial decision-making.
            </p>

          </div>


          <div className="dd-report-layout">

            <div className="dd-report-visual">

              <div className="dd-report-paper">

                <div className="dd-report-paper-top">

                  <span>
                    LAW BRIDGE CAPITAL
                  </span>


                  <span>
                    CONFIDENTIAL
                  </span>

                </div>


                <div className="dd-report-paper-title">

                  <span>
                    UNDERWRITING
                  </span>

                  <strong>
                    Intelligence
                    <br />

                    Report
                  </strong>

                </div>


                <div className="dd-report-paper-lines">

                  <span />
                  <span />
                  <span />
                  <span />
                  <span />

                </div>


                <div className="dd-report-paper-footer">

                  STRATEGIC DECISION SUPPORT

                </div>

              </div>

            </div>


            <div className="dd-report-list">

              {reportItems.map((item, index) => (

                <div
                  className="dd-report-item"
                  key={item}
                >

                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>


                  <p>
                    {item}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>



      {/* =====================================================
    WHY LAW BRIDGE CAPITAL
===================================================== */}

        <section className="dd-advantage">

        <div className="dd-advantage-orb dd-advantage-orb-one" />
        <div className="dd-advantage-orb dd-advantage-orb-two" />


        <div className="dd-advantage-container">


            {/* =====================================================
                HEADER
            ===================================================== */}

            <div className="dd-advantage-top">

            <div className="dd-advantage-heading">

                <p className="section-label">
                WHY LAW BRIDGE CAPITAL
                </p>


                <h2>
                Beyond the
                <br />

                <span>
                    legal opinion.
                </span>
                </h2>

            </div>


            <div className="dd-advantage-introduction">

                <div className="dd-advantage-intro-number">

                <span>
                    05
                </span>

                <p>
                    Integrated perspectives.
                    <br />

                    One informed decision.
                </p>

                </div>


                <p className="dd-advantage-intro-copy">

                We look beyond isolated legal questions to examine
                the complete opportunity — combining legal analysis,
                commercial intelligence, financial assessment and
                recovery strategy.

                </p>

            </div>

            </div>


            {/* =====================================================
                DIVIDER
            ===================================================== */}

            <div className="dd-advantage-divider">

            <span />

            <p>
                A MULTI-DIMENSIONAL APPROACH TO DECISION-MAKING
            </p>

            <span />

            </div>


            {/* =====================================================
                PILLARS
            ===================================================== */}

            <div className="dd-advantage-pillars">


            <article className="dd-advantage-pillar">

                <div className="dd-advantage-pillar-top">

                <span className="dd-advantage-number">
                    01
                </span>


                

                </div>


                <div className="dd-advantage-pillar-content">

                <h3>
                    Legal
                    <br />

                    Analysis
                </h3>


                <p>
                    Understanding the legal position,
                    enforceability and potential risks.
                </p>

                </div>

            </article>


            <article className="dd-advantage-pillar">

                <div className="dd-advantage-pillar-top">

                <span className="dd-advantage-number">
                    02
                </span>


                

                </div>


                <div className="dd-advantage-pillar-content">

                <h3>
                    Commercial
                    <br />

                    Intelligence
                </h3>


                <p>
                    Evaluating the broader business
                    and commercial environment.
                </p>

                </div>

            </article>


            <article className="dd-advantage-pillar">

                <div className="dd-advantage-pillar-top">

                <span className="dd-advantage-number">
                    03
                </span>


                

                </div>


                <div className="dd-advantage-pillar-content">

                <h3>
                    Financial
                    <br />

                    Assessment
                </h3>


                <p>
                    Examining financial exposure,
                    value and economic realities.
                </p>

                </div>

            </article>


            <article className="dd-advantage-pillar">

                <div className="dd-advantage-pillar-top">

                <span className="dd-advantage-number">
                    04
                </span>


                

                </div>


                <div className="dd-advantage-pillar-content">

                <h3>
                    Recovery
                    <br />

                    Feasibility
                </h3>


                <p>
                    Assessing practical recovery
                    possibilities and outcomes.
                </p>

                </div>

            </article>


            <article className="dd-advantage-pillar dd-advantage-pillar-featured">

                <div className="dd-advantage-pillar-top">

                <span className="dd-advantage-number">
                    05
                </span>


                

                </div>


                <div className="dd-advantage-pillar-content">

                <h3>
                    Strategic
                    <br />

                    Decision-Making
                </h3>


                <p>
                    Bringing every perspective
                    together into one clear direction.
                </p>

                </div>

            </article>


            </div>


            {/* =====================================================
                FOOTER
            ===================================================== */}

            <div className="dd-advantage-footer">

            <p>
                LAW × CAPITAL × STRATEGY
            </p>


            <div className="dd-advantage-footer-line" />


            <p>
                BUILT FOR INFORMED DECISIONS
            </p>

            </div>


        </div>

        </section>


      {/* =====================================================
          PRACTICAL APPLICATIONS
      ===================================================== */}

      <section className="dd-applications">

        <div className="dd-applications-container">

          <div className="dd-applications-header">

            <p className="section-label">
              WHEN TO REQUEST AN ASSESSMENT
            </p>


            <h2>
              Evaluate
              <span>
                before
              </span>

              <br />

              you commit.
            </h2>

          </div>


          <div className="dd-applications-grid">

            {applications.map((application, index) => (

              <div
                className="dd-application"
                key={application}
              >

                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>


                <h3>
                  {application}
                </h3>


                

              </div>

            ))}

          </div>

        </div>

      </section>



      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="dd-cta">

        <div className="dd-cta-image">

          {/* ADD CTA BACKGROUND IMAGE HERE */}

          <Image
            src="/images/due-diligence-cta.jpg"
            alt="Strategic decision making"
            fill
          />

        </div>


        <div className="dd-cta-overlay" />


        <div className="dd-cta-container">

          <p className="section-label">
            READY TO EVALUATE?
          </p>


          <h2>
            Turn uncertainty
            <br />

            into
            <span>
              clarity.
            </span>
          </h2>


          <p>
            Gain a structured understanding of your matter's legal
            strength, recovery potential and commercial viability
            before committing significant time, capital or legal
            resources.
          </p>


          <Link
            href="/request-evaluation"
            className="dd-cta-button"
          >

            Request Your Assessment

            <span>
              ↗
            </span>

          </Link>

        </div>

      </section>

    </main>
  );
}