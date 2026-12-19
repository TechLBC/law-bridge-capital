
import Link from "next/link";
import styles from "./page.module.css";

const sections = [
  {
    title: "2.1 Nature and Limitation of Services",
    paragraphs: [
      "By accessing the site, users affirm they have carefully read, fully comprehended, and irrevocably consent to these terms, which form a legally enforceable contract between the user and Law Bridge Capital.",
    ],
  },
  {
    title: "2.2 Nature & Limitation of Services",
    paragraphs: [
      "Law Bridge Capital specialises in litigation funding, legal finance structuring, and strategic recovery facilitation exclusively.",
      "Scope and Exclusions",
      "The Company does not render legal advice or opinions; nor does it function as an advocate, solicitor, or legal representative in any capacity. No guarantees are extended regarding the success, recovery amounts, or outcomes of any legal proceedings.",
    ],
  },
  {
    title: "2.3 Evaluation Is Not Commitment",
    paragraphs: [
      "Submission of case details, documents, or funding proposals does not constitute an offer, acceptance, or binding commitment to provide funding.",
      "No Binding Obligation",
      "All potential engagements remain subject to comprehensive internal evaluations, risk assessments, requisite approvals, and execution of definitive legal agreements.",
    ],
  },
  {
    title: "2.4 User Representations & Warranties",
    paragraphs: [
      "Users submitting information provide the following representations and warranties, which form fundamental conditions of any engagement:",
      "User Representations and Warranties",
    ],
    bullets: [
      "The underlying claim or matter is lawful, valid, subsisting, and enforceable under applicable laws.",
      "No statutory limitation periods or bars to enforcement apply.",
      "All furnished information, documents, and disclosures remain complete, accurate, truthful, and made in good faith.",
      "No existing parallel funding arrangements, conflicting interests, or undisclosed material facts exist without full prior disclosure.",
    ],
    closingParagraphs: [
      "Any material breach of these warranties entitles Law Bridge Capital to terminate or void the engagement at its sole discretion, without prejudice to other remedies.",
    ],
  },
  {
    title: "2.5 Intellectual Property & Confidential Frameworks",
    paragraphs: [
      "All methodologies, evaluation frameworks, templates, proprietary tools, and website content constitute the exclusive intellectual property of Law Bridge Capital.",
      "IP Protection and Restrictions",
      "Users shall not reproduce, distribute, reverse-engineer, adapt, or misuse such intellectual property in any form without prior written authorisation. Any unauthorised use subjects the offender to injunctive relief and damages under applicable Indian intellectual property laws.",
    ],
  },
  {
    title: "2.6 Limitation of Liability",
    paragraphs: [
      "Law Bridge Capital's liability remains limited to the fullest extent permitted by applicable law.",
      "Exclusion of Liability",
      "The Company bears no responsibility for indirect, incidental, consequential, special, punitive, or speculative damages, encompassing but not limited to lost profits, business interruption, or opportunities forgone, arising from website use or services.",
    ],
  },
  {
    title: "2.7 Indemnity",
    paragraphs: [
      "Users undertake to indemnify, defend, and hold harmless Law Bridge Capital, its affiliates, officers, and agents from all claims, losses, damages, penalties, liabilities, or proceedings.",
      "Indemnification Obligation",
      "This indemnity encompasses any third-party claims arising from the user's breach of these Terms, misrepresentations, inaccuracies in disclosures, or violations of applicable laws.",
    ],
  },
  {
    title: "2.8 Governing Law & Jurisdiction",
    paragraphs: [
      "These Terms of Use shall be governed exclusively by the laws of India, without regard to conflict of laws principles.",
      "Jurisdiction Clause",
      "Subject to the above, courts of competent jurisdiction at Mumbai, Maharashtra—being the situs of Law Bridge Capital's principal place of business—shall exercise exclusive jurisdiction over any disputes arising hereunder.",
    ],
  },
];

export default function TermsOfUsePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowLine} />
            WEBSITE POLICIES
          </div>

          <h1 className={styles.heroTitle}>
            Terms of <em>Use.</em>
          </h1>

          <p className={styles.heroDescription}>
            (a) Access to and use of the website www.lawbridgecapital.com
            (the &quot;Site&quot;) constitutes the user&apos;s unconditional
            acceptance of these Terms of Use, the Privacy Policy and any
            other policies, disclaimers or guidelines published by Law
            Bridge Capital (the &quot;Company&quot;). Users agree to be
            bound by all such terms as a condition of accessing or using
            the Site.
          </p>

          <div className={styles.heroMeta}>
            <span>LAW BRIDGE CAPITAL</span>
            <span className={styles.metaDivider} />
            <span>WEBSITE TERMS</span>
          </div>
        </div>

        <div className={styles.heroDecoration} aria-hidden="true">
          <span className={styles.decorationCircle} />
          <span className={styles.decorationLine} />
          <span className={styles.decorationLabel}>LBC / TERMS</span>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.contentLayout}>
          <aside className={styles.sidebar}>
            <p className={styles.sidebarLabel}>IN THIS DOCUMENT</p>

            <nav aria-label="Terms of Use sections">
              {sections.map((section, index) => (
                <a
                  key={section.title}
                  href={`#terms-${index + 1}`}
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
              <span className={styles.introLabel}>TERMS OF USE</span>

              <p>
                (b) By accessing or using the Site, users acknowledge that
                they have carefully read, fully understood and voluntarily
                agreed to these Terms of Use. These Terms form a legally
                binding agreement between the user and Law Bridge Capital.
                Users who do not agree to these Terms must cease all access
                and use of the Site immediately.
              </p>
            </div>

            {sections.map((section, index) => (
              <section
                id={`terms-${index + 1}`}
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
                      <ol>
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ol>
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
                <span>Terms of Use</span>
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
              Have a Case? <em>Let’s Discuss.</em>
            </h2>
            <p>Turn disputes into assets with risk-free funding.</p>
          </div>

          <Link href="/request-evaluation" className={styles.contactButton}>
            Contact Us <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
