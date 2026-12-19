
import Link from "next/link";
import styles from "./page.module.css";

const sections = [
  {
    title: "Scope of Fees",
    paragraphs: [
      "Law Bridge Capital charges fees for all three of its services including but not limited to underwriting, evaluation, due diligence, structuring or advisory services as consideration for specialised professional expertise, internal resources and administrative efforts.",
    ],
  },
  {
    title: "1.1 Non-Refundable Nature",
    paragraphs: [
      "All fees paid to Law Bridge Capital are strictly non-refundable. This policy reflects the irreversible allocation of professional time, expertise, internal resources, and administrative efforts, irrespective of the outcome of any funding proposal or engagement.",
    ],
  },
  {
    title: "1.2 Circumstances Where Refunds Are Not Permitted",
    paragraphs: [
      "(a) General Non-Refundability",
      "No refunds shall be granted in the following circumstances:",
    ],
    bullets: [
      "Funding or support requests declined following evaluation or assessment.",
      "Claims assessed as unviable or unsuitable for funding.",
      "Termination of an engagement due to non-disclosure, breach of warranties, or lack of cooperation.",
      "Delays, failures, or adverse outcomes resulting from client acts, omissions, decisions, or external factors beyond the Company's control.",
    ],
    closingParagraphs: [
      "By making any payment to Law Bridge Capital, the Client acknowledges and agrees to the non-refundable nature of all fees and accepts that no claims for refund shall arise under any circumstances unless otherwise explicitly agreed in writing by the Company.",
    ],
  },
  {
    title: "1.2(b) BridgeScore™ Report Fees",
    paragraphs: [
      "Fees paid for BridgeScore™ reports constitute full and irrevocable consideration for research, data processing, analytical modelling, and report preparation. Once report generation commences, such fees are strictly non-refundable, irrespective of the Client's satisfaction, subsequent business decisions, or outcomes.",
    ],
  },
  {
    title: "1.2(c) Consultancy and Compliance Management Services",
    paragraphs: [
      "Fees paid for Consultancy and Compliance Management services are strictly non-refundable. Any refund shall remain entirely discretionary and subject to the Company's prior written approval.",
    ],
  },
  {
    title: "1.2(d) Engagement Letter Fees",
    paragraphs: [
      "Fees paid under an engagement letter are strictly non-refundable once the engagement has been initiated. No refund shall be available for partial utilisation, early termination, or any change in scope.",
    ],
  },
  {
    title: "1.3 Exceptional Refunds",
    paragraphs: [
      "(a) Discretionary Approval",
      "Any refund, if exceptionally approved, shall be at the sole discretion of Law Bridge Capital and must be formalised in writing by an authorised representative of the Company.",
      "Approved refunds shall be capped at the net amount paid after applicable taxes, levies, and other obligations. Refunds shall be processed within a reasonable timeframe determined by the Company.",
      "(b) Limited Circumstances for Consideration",
      "Refunds relating to BridgeScore™, Consultancy and Compliance Management, and engagement letter services may be considered only in rare cases involving duplicate payments or technical errors directly and solely attributable to the Company's systems or processes. Such consideration remains at the Company's sole discretion.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            WEBSITE POLICIES
          </div>

          <h1 className={styles.heroTitle}>
            Refund <em>Policy.</em>
          </h1>

          <p className={styles.heroDescription}>
            Law Bridge Capital charges fees for specialised professional
            expertise, internal resources and administrative efforts. All
            fees are strictly non-refundable, subject to the limited
            provisions expressly stated in this Policy.
          </p>

          <div className={styles.heroMeta}>
            <span>LAW BRIDGE CAPITAL</span>
            <span className={styles.metaDivider} />
            <span>PAYMENTS &amp; REFUNDS</span>
          </div>
        </div>

        <div className={styles.heroDecoration} aria-hidden="true">
          <span className={styles.decorationCircle} />
          <span className={styles.decorationLine} />
          <span className={styles.decorationLabel}>LBC / REFUNDS</span>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.contentLayout}>
          <aside className={styles.sidebar}>
            <p className={styles.sidebarLabel}>IN THIS DOCUMENT</p>

            <nav aria-label="Refund Policy sections">
              {sections.map((section, index) => (
                <a
                  key={section.title}
                  href={`#refund-${index + 1}`}
                  className={styles.sidebarLink}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{section.title}</span>
                </a>
              ))}
            </nav>
          </aside>

          <div className={styles.document}>
            <div className={styles.intro}>
              <span className={styles.introLabel}>IMPORTANT INFORMATION</span>

              <p>
                Law Bridge Capital charges fees for its services, including
                underwriting, evaluation, due diligence, structuring and
                advisory services. These fees are consideration for
                specialised professional expertise, internal resources and
                administrative efforts.
              </p>

              <p>
                All fees paid to Law Bridge Capital are strictly
                non-refundable, subject to the limited circumstances
                expressly described in this Policy.
              </p>
            </div>

            {sections.map((section, index) => (
              <section
                id={`refund-${index + 1}`}
                key={section.title}
                className={styles.documentSection}
              >
                <div className={styles.sectionNumber}>
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className={styles.sectionBody}>
                  <h2>{section.title}</h2>

                  <div className={styles.sectionContent}>
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={`${section.title}-paragraph-${paragraphIndex}`}>
                        {paragraph}
                      </p>
                    ))}

                    {section.bullets && (
                      <ul>
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {section.closingParagraphs?.map(
                      (paragraph, paragraphIndex) => (
                        <p key={`${section.title}-closing-${paragraphIndex}`}>
                          {paragraph}
                        </p>
                      ),
                    )}
                  </div>
                </div>
              </section>
            ))}

            <div className={styles.documentFooter}>
              <span className={styles.footerRule} />
              <p>
                LAW BRIDGE CAPITAL
                <br />
                <span>Refund Policy</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.contactInner}>
          <div>
            <span className={styles.contactEyebrow}>LAW BRIDGE CAPITAL</span>
            <h2>
              Questions about <em>our services?</em>
            </h2>
            <p>Contact us to discuss a funding or consultancy enquiry.</p>
          </div>

          <Link href="/request-evaluation" className={styles.contactButton}>
            Contact Us <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
