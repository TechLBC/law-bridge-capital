"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

type Category = "All Reports" | "Disputes & Recovery" | "Business Intelligence" | "Individual Verification";

type Report = {
  number: string;
  title: string;
  category: Exclude<Category, "All Reports">;
  question: string;
  suitedFor: string;
  covers: string[];
  receive: string;
  href: string;
  shortDescription: string;
};

const reports: Report[] = [
  {
    number: "01",
    title: "Underwriting and Due Diligence",
    category: "Disputes & Recovery",
    question: "Can my claim qualify for legal process funding?",
    suitedFor: "Claimants and advocates seeking funding for a legal matter.",
    covers: [
      "Legal merits, limitation and evidence",
      "Respondent capacity and recovery prospects",
      "Case budget and funding economics",
    ],
    receive:
      "A reasoned funding recommendation and the key risks affecting the decision.",
    href: "/contact?service=underwriting#evaluation",
    shortDescription: "Assess the merits, risks and funding potential of a legal claim.",
  },
  {
    number: "02",
    title: "Respondent Intelligence Report",
    category: "Disputes & Recovery",
    question: "Who am I pursuing, and what should I know about them?",
    suitedFor: "Claimants and counsel assessing the opposing party.",
    covers: [
      "Entity identity and operating status",
      "Key principals and business connections",
      "Available litigation and insolvency indicators",
    ],
    receive:
      "A consolidated respondent profile to inform recovery strategy.",
    href: "/contact?service=respondent#evaluation",
    shortDescription: "Build a clearer picture of the opposing party before taking action.",
  },
  {
    number: "03",
    title: "Asset & Enforcement Intelligence Report",
    category: "Disputes & Recovery",
    question: "I have a decree or award. Where should execution efforts focus?",
    suitedFor: "Decree holders, award holders and advocates handling execution.",
    covers: [
      "Available asset and ownership indicators",
      "Encumbrance signals and jurisdiction links",
      "Enforcement leads and verification gaps",
    ],
    receive:
      "An intelligence brief helping counsel prioritise further verification and execution efforts.",
    href: "/contact?service=enforcement#evaluation",
    shortDescription: "Identify asset leads and inform your next enforcement steps.",
  },
  {
    number: "04",
    title: "Credit Intelligence Report",
    category: "Business Intelligence",
    question: "Should I offer credit, and how much exposure should I take?",
    suitedFor: "Businesses assessing a customer or trade-credit request.",
    covers: [
      "Available financial and payment indicators",
      "Existing exposure and adverse signals",
      "Payment safeguards and exposure guidance",
    ],
    receive:
      "A credit-risk assessment to support payment terms and exposure decisions.",
    href: "/contact?service=credit#evaluation",
    shortDescription: "Make more informed credit and payment-term decisions.",
  },
  {
    number: "05",
    title: "Business Intelligence & Risk Assessment Report",
    category: "Business Intelligence",
    question: "Is this business a suitable commercial partner?",
    suitedFor:
      "Businesses onboarding suppliers, distributors or other counterparties.",
    covers: [
      "Business identity, ownership and operations",
      "Available financial and compliance indicators",
      "Litigation signals and material risk flags",
    ],
    receive:
      "A broader view of the counterparty’s business risks before entering a relationship.",
    href: "/contact?service=business-risk#evaluation",
    shortDescription: "Understand a business before entering a commercial relationship.",
  },
  {
    number: "06",
    title: "Individual Profile Report",
    category: "Individual Verification",
    question: "What can be verified about this individual’s background?",
    suitedFor:
      "Clients with a defined individual-verification requirement.",
    covers: [
      "Identity and professional background",
      "Business affiliations and relevant public records",
      "Verification status, discrepancies and information gaps",
    ],
    receive:
      "A structured personal profile within the agreed scope, using permitted sources and consent where required.",
    href: "/contact?service=individual-profile#evaluation",
    shortDescription: "Review an individual's background within an agreed verification scope.",
  },
];

const filters: Category[] = [
  "All Reports",
  "Disputes & Recovery",
  "Business Intelligence",
  "Individual Verification",
];

export default function ReportsPage() {
  const [activeFilter, setActiveFilter] = useState<Category>("All Reports");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const visibleReports =
    activeFilter === "All Reports"
      ? reports
      : reports.filter((report) => report.category === activeFilter);

  useEffect(() => {
    if (!selectedReport) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedReport(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedReport]);

  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              OUR REPORTS
            </span>

            <h1>
              The clarity
              <br />
              to move <span>forward.</span>
            </h1>

            <p className={styles.heroDescription}>
              Every decision begins with the right information. Explore our
              intelligence and assessment reports to find the clarity your
              next move requires.
            </p>

            <a href="#report-library" className={styles.heroLink}>
              Explore our reports <span aria-hidden="true">↘</span>
            </a>
          </div>

          <div className={styles.heroAside}>
            <div className={styles.heroAsideTop}>
              <span className={styles.heroAsideLabel}>THE RIGHT INSIGHT</span>
              <span className={styles.heroAsideNumber}>06</span>
            </div>

            <div className={styles.heroAsideDivider} />

            <p className={styles.heroAsideText}>
              Six specialised reports.
              <br />
              One clearer way forward.
            </p>

            <div className={styles.heroReportList}>
              <span>01 — Underwriting & Due Diligence</span>
              <span>02 — Respondent Intelligence</span>
              <span>03 — Asset & Enforcement Intelligence</span>
              <span>04 — Credit Intelligence</span>
              <span>05 — Business Intelligence & Risk Assessment</span>
              <span>06 — Individual profile</span>
            </div>
          </div>
        </div>

        <div className={styles.heroBottom}>
          <span>INFORMED DECISIONS. STRONGER POSITION.</span>
          <span>LAW BRIDGE CAPITAL</span>
        </div>
      </section>

      {/* REPORT LIBRARY */}
      <section id="report-library" className={styles.library}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              FIND YOUR REPORT
            </span>
            <h2>What do you need to find out?</h2>
            <p>
              Start with your situation. Each report answers a different
              question, so you can choose the assessment that fits your next
              decision.
            </p>
          </div>

          <span className={styles.reportCount}>
            06 <small>REPORTS</small>
          </span>
        </div>

        <div className={styles.filterBar} aria-label="Filter reports">
          <div className={styles.filterButtons}>
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`${styles.filterButton} ${
                  activeFilter === filter ? styles.filterActive : ""
                }`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <span className={styles.resultsCount}>
            {visibleReports.length.toString().padStart(2, "0")} RESULTS
          </span>
        </div>

        <div className={styles.reportGrid}>
          {visibleReports.map((report) => (
            <button
              type="button"
              key={report.number}
              className={styles.reportCard}
              onClick={() => setSelectedReport(report)}
              aria-label={`View details for ${report.title}`}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardNumber}>{report.number}</span>
                <span className={styles.cardArrow} aria-hidden="true">
                  ↗
                </span>
              </div>

              <span className={styles.cardCategory}>{report.category}</span>

              <h3>{report.title}</h3>

              <p className={styles.cardDescription}>
                {report.shortDescription}
              </p>

              <span className={styles.cardAction}>
                View report details <span aria-hidden="true">→</span>
              </span>
            </button>
          ))}
        </div>

        <div className={styles.libraryFooter}>
          <span>NOT SURE WHERE TO BEGIN?</span>
          <a href="/contact#evaluation">
            Tell us what you need <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* COMPARISON */}
      <section className={styles.comparison}>
        <div className={styles.comparisonHeading}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            MAKING THE RIGHT CHOICE
          </span>
          <h2>Two common questions. Two different approaches.</h2>
          <p>
            Some reports may sound similar. The distinction lies in the
            decision you are trying to make.
          </p>
        </div>

        <div className={styles.comparisonGrid}>
          <article className={styles.comparisonCard}>
            <span className={styles.comparisonIndex}>01 / 02</span>
            <div className={styles.comparisonTitles}>
              <div>
                <span>RESPONDENT INTELLIGENCE</span>
                <h3>Know who you are pursuing.</h3>
              </div>
              <span className={styles.comparisonVs}>VS</span>
              <div>
                <span>ASSET & ENFORCEMENT</span>
                <h3>Know where execution may focus.</h3>
              </div>
            </div>
            <p>
              Choose Respondent Intelligence to understand the opposing party
              and business connections. Choose Asset & Enforcement when you
              hold a decree or award and need asset leads to support execution.
            </p>
          </article>

          <article className={styles.comparisonCard}>
            <span className={styles.comparisonIndex}>02 / 02</span>
            <div className={styles.comparisonTitles}>
              <div>
                <span>CREDIT INTELLIGENCE</span>
                <h3>Assess credit exposure.</h3>
              </div>
              <span className={styles.comparisonVs}>VS</span>
              <div>
                <span>BUSINESS RISK ASSESSMENT</span>
                <h3>Assess the wider relationship.</h3>
              </div>
            </div>
            <p>
              Credit Intelligence focuses on credit exposure and payment
              terms. Business Intelligence & Risk Assessment provides a
              broader review of a proposed business relationship.
            </p>
          </article>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            LET'S START WITH YOUR OBJECTIVE
          </span>

          <h2>Still deciding which report you need?</h2>

          <p>
            Share your objective and a brief summary. Our team will help
            identify the relevant report and agree its scope.
          </p>

          <Link href="/contact#evaluation" className={styles.ctaButton}>
            Help me choose a report <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={styles.ctaMark} aria-hidden="true">
          LBC<span>.</span>
        </div>
      </section>

      {/* REPORT DETAILS MODAL */}
      {selectedReport && (
        <div
          className={styles.modalBackdrop}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedReport(null);
            }
          }}
        >
          <section
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-modal-title"
          >
            <div className={styles.modalTop}>
              <span className={styles.modalNumber}>
                REPORT {selectedReport.number}
              </span>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setSelectedReport(null)}
                aria-label="Close report details"
              >
                ×
              </button>
            </div>

            <span className={styles.modalCategory}>
              {selectedReport.category}
            </span>

            <h2 id="report-modal-title">{selectedReport.title}</h2>

            <p className={styles.modalQuestion}>
              “{selectedReport.question}”
            </p>

            <div className={styles.modalDivider} />

            <div className={styles.modalDetails}>
              <div>
                <span className={styles.detailLabel}>BEST SUITED FOR</span>
                <p>{selectedReport.suitedFor}</p>
              </div>

              <div>
                <span className={styles.detailLabel}>WHAT IT COVERS</span>
                <ul>
                  {selectedReport.covers.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <span className={styles.detailLabel}>WHAT YOU RECEIVE</span>
                <p>{selectedReport.receive}</p>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <span>Ready to discuss this report?</span>
              <Link href={selectedReport.href} className={styles.modalButton}>
                Discuss this report <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}