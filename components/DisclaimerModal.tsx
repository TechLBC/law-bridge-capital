
"use client";

import { useEffect, useState } from "react";
import styles from "./DisclaimerModal.module.css";

const STORAGE_KEY = "lbc-disclaimer-accepted";

export default function DisclaimerModal() {
  const [hasAccepted, setHasAccepted] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  useEffect(() => {
    try {
      const accepted = sessionStorage.getItem(STORAGE_KEY);

      if (accepted === "true") {
        setHasAccepted(true);
      }
    } catch {
      // Keep the disclaimer visible if storage is unavailable.
    }
  }, []);

  useEffect(() => {
    if (hasAccepted) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [hasAccepted]);

  const handleAccept = () => {
    if (!isChecked) return;

    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Acceptance still applies for the current page.
    }

    setHasAccepted(true);
  };

  if (hasAccepted) return null;

  return (
    <div className={styles.overlay}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="disclaimer-title"
        aria-describedby="disclaimer-description"
      >
        {/* Compact Brand Header */}
        <header className={styles.brandHeader}>
          <div className={styles.brandIdentity}>
            <div className={styles.logoContainer}>
              <img
                src="/images/LBC-LOGO-CIRCLE.png"
                alt="Law Bridge Capital"
                className={styles.logo}
              />
            </div>

            <div className={styles.brandText}>
              <span className={styles.brandName}>
                LAW BRIDGE CAPITAL
              </span>

              <span className={styles.brandSubtitle}>
                Legal Process Funding & Consultancy
              </span>
            </div>
          </div>

          <span className={styles.headerLabel}>
            WEBSITE DISCLAIMER
          </span>
        </header>

        <div className={styles.divider} />

        {/* Main Content */}
        <main className={styles.content}>
          <section className={styles.titleSection}>
            <span className={styles.eyebrow}>
              IMPORTANT INFORMATION
            </span>

            <h1 id="disclaimer-title">
              Disclaimer & User Acknowledgement
            </h1>

            <p className={styles.titleDescription}>
              Please read the following notice carefully before accessing
              our website.
            </p>
          </section>

          {/* Two-column information area */}
          <div className={styles.informationGrid}>
            <section
              className={styles.notice}
              id="disclaimer-description"
            >
              <div className={styles.sectionHeading}>
                <span className={styles.sectionNumber}>01</span>
                <h2>Important Notice</h2>
              </div>

              <div className={styles.noticeBody}>
                <p>
                  Law Bridge Capital operates as an independent Legal Process
                  Funding and Consultancy organization. It is neither a law
                  firm nor a provider of legal advice or representation.
                </p>

                <p>
                  The content of this website is for informational purposes
                  only. Users access this site voluntarily and understand
                  that no solicitation or advertisement is intended.
                </p>

                <p>
                  Any legal representation work, where required, is carried
                  out exclusively by independent advocates or law firms
                  engaged directly by clients.
                </p>
              </div>
            </section>

            <section className={styles.acknowledgement}>
              <div className={styles.sectionHeading}>
                <span className={styles.sectionNumber}>02</span>
                <h2>User Acknowledgement</h2>
              </div>

              <p className={styles.acknowledgementIntro}>
                By accessing this website, you acknowledge that:
              </p>

              <ul>
                <li>
                  No invitation or inducement has been made to solicit work.
                </li>

                <li>
                  Engagements are limited to consultancy, funding facilitation,
                  and coordination.
                </li>

                <li>
                  Law Bridge Capital’s services comply with the ethical and
                  statutory boundaries applicable under Indian law.
                </li>
              </ul>
            </section>
          </div>

          {/* Acceptance */}
          <section className={styles.acceptanceSection}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={isChecked}
                onChange={(event) =>
                  setIsChecked(event.target.checked)
                }
              />

              <span className={styles.customCheckbox}>
                {isChecked && (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12.5L10 17L19 7"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>

              <span className={styles.acceptanceText}>
                I fully accept the terms contained in this disclaimer and
                agree to access the website in accordance with the ethical
                framework and statutory limits under Indian law.
              </span>
            </label>
          </section>

          {/* Action */}
          <div className={styles.actionSection}>
            <span
              className={`${styles.requiredNote} ${
                isChecked ? styles.acceptedNote : ""
              }`}
            >
              {isChecked
                ? "Thank you. You may now continue."
                : "Please accept the disclaimer to proceed."}
            </span>

            <button
              type="button"
              className={styles.acceptButton}
              disabled={!isChecked}
              onClick={handleAccept}
            >
              Accept & Continue
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </main>

        {/* Footer */}
        <footer className={styles.modalFooter}>
          <span>
            © {new Date().getFullYear()} Law Bridge Capital
          </span>

          <span className={styles.footerDivider} />

          <span>
            Professional. Ethical. Independent.
          </span>
        </footer>
      </div>
    </div>
  );
}
