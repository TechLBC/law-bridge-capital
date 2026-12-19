"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./FloatingContact.module.css";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.wrapper}>
      {isOpen && (
        <section
          className={styles.panel}
          id="floating-contact-panel"
          aria-label="Contact Law Bridge Capital"
        >
          <div className={styles.panelHeader}>
            <div className={styles.brandMark}>
              <img
                src="/images/LBC-LOGO-CIRCLE.png"
                alt="Law Bridge Capital"
                className={styles.logo}
              />
            </div>

            <button
              type="button"
              className={styles.closeButton}
              onClick={() => setIsOpen(false)}
              aria-label="Close contact panel"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <p className={styles.eyebrow}>LAW BRIDGE CAPITAL</p>

          <h2 className={styles.heading}>
            Let&apos;s start a
            <br />
            <span>conversation.</span>
          </h2>

          <p className={styles.description}>
            Have a case, a business enquiry, or a question about our services?
            Our team is here to help you take the next step.
          </p>

          {/* Request Evaluation */}
          <Link
            href="/request-evaluation"
            className={styles.primaryAction}
            onClick={() => setIsOpen(false)}
          >
            Request Evaluation
            <span aria-hidden="true">↗</span>
          </Link>

          {/* Phone */}
          <a
            href="tel:+919324856472"
            className={styles.phoneAction}
          >
            <span className={styles.phoneIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M7 3.8H4.8C3.8 3.8 3 4.6 3.1 5.6C3.7 13.7 10.3 20.3 18.4 20.9C19.4 21 20.2 20.2 20.2 19.2V17L15.7 15.7L13.9 17.5C10.8 16.1 7.9 13.2 6.5 10.1L8.3 8.3L7 3.8Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <span className={styles.phoneDetails}>
              <span className={styles.phoneLabel}>CALL OUR TEAM</span>
              <strong>+91 93248 56472</strong>
            </span>

            <span className={styles.phoneArrow} aria-hidden="true">
              ↗
            </span>
          </a>

          <div className={styles.panelFooter}>
            <span className={styles.statusDot} />
            <span>Mon – Sat · 10:00 AM – 6:30 PM IST</span>
          </div>
        </section>
      )}

      {/* Floating Contact Button */}
      <button
        type="button"
        className={`${styles.floatingButton} ${
          isOpen ? styles.floatingButtonOpen : ""
        }`}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="floating-contact-panel"
        aria-label={
          isOpen ? "Close Contact Us panel" : "Open Contact Us panel"
        }
      >
        <span className={styles.buttonIcon} aria-hidden="true">
          {isOpen ? (
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M20 11.5C20 15.64 16.42 19 12 19C10.77 19 9.61 18.74 8.58 18.28L4 20L5.36 16.5C4.5 15.14 4 13.39 4 11.5C4 7.36 7.58 4 12 4C16.42 4 20 7.36 20 11.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 11.5H15.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </span>

        <span className={styles.buttonLabel}>
          {isOpen ? "Close" : "Contact Us"}
        </span>

        {!isOpen && (
          <span
            className={styles.pulse}
            aria-hidden="true"
          />
        )}
      </button>
    </div>
  );
}