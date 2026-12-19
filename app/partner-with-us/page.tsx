
"use client";

import { useState, type FormEvent } from "react";
import styles from "./page.module.css";

const professions = [
  "Lawyer",
  "Chartered Accountant",
  "Company Secretry",
  "Professional",
  "Consultant",
  "Other",
];

export default function PartnerWithUsPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Connect this form to the enquiry API before accepting live submissions.
    setSubmitted(true);
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>LAW BRIDGE CAPITAL</span>

          <h1>
            Partner With Us
          </h1>

          <p>
            Strong partnerships begin with shared values and professional
            trust. Join our network and explore opportunities to collaborate
            with Law Bridge Capital.
          </p>

          <a href="#partner-form" className={styles.heroButton}>
            Become a Partner <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className={styles.introSection}>
        <div className={styles.introInner}>
          <div className={styles.introCopy}>
            <span className={styles.sectionLabel}>OUR PARTNER NETWORK</span>

            <h2>
              Expertise that creates stronger connections.
            </h2>

            <p>
              We welcome enquiries from legal professionals, chartered
              accountants, consultants and other professionals interested in
              exploring a potential association with Law Bridge Capital.
            </p>

            <p>
              Share your professional details with us. Our team can review
              your enquiry and determine the appropriate next steps for a
              potential collaboration.
            </p>
          </div>

          <aside className={styles.partnerPanel}>
            <span className={styles.panelEyebrow}>WHO CAN CONNECT WITH US</span>

            <ul className={styles.professionList}>
              {professions.map((profession) => (
                <li key={profession}>
                  <span className={styles.listMark} aria-hidden="true">
                    →
                  </span>
                  {profession === "Company Secretry"
                    ? "Company Secretary"
                    : profession}
                </li>
              ))}
            </ul>

            <div className={styles.panelNote}>
              Professional integrity. Meaningful collaboration. Shared
              opportunities.
            </div>
          </aside>
        </div>
      </section>

      <section className={styles.formSection} id="partner-form">
        <div className={styles.formLayout}>
          <div className={styles.formIntro}>
            <span className={styles.sectionLabel}>GET IN TOUCH</span>
            <h2>Let's explore a partnership.</h2>
            <p>
              Complete the form with your contact and professional details.
              Our team can use this information to understand your background
              and enquiry.
            </p>

            <div className={styles.formInfo}>
              <span className={styles.infoLine} />
              <p>
                Please ensure your contact details are accurate so we can
                follow up on your enquiry.
              </p>
            </div>
          </div>

          <div className={styles.formCard}>
            {submitted ? (
              <div className={styles.successState} role="status">
                <div className={styles.successIcon}>✓</div>
                <h3>Thank you for your interest.</h3>
                <p>
                  Your form has been completed, but it has not yet been sent
                  to Law Bridge Capital. Online submission will be enabled
                  after the backend is connected.
                </p>
                <button
                  type="button"
                  className={styles.submitButton}
                  onClick={() => setSubmitted(false)}
                >
                  Back to Form
                </button>
              </div>
            ) : (
              <>
                <div className={styles.formHeading}>
                  <h3>Partner enquiry form</h3>
                  <p>
                    Fields marked <span>*</span> are required.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className={styles.formGrid}>
                    <div className={styles.field}>
                      <label htmlFor="partner-full-name">
                        Full name <span>*</span>
                      </label>
                      <input
                        id="partner-full-name"
                        name="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="partner-phone">
                        Contact number <span>*</span>
                      </label>
                      <input
                        id="partner-phone"
                        name="contactNumber"
                        type="tel"
                        placeholder="Enter your contact number"
                        autoComplete="tel"
                        pattern="[+0-9() .-]{7,20}"
                        title="Enter a valid contact number"
                        required
                      />
                    </div>

                    <div className={`${styles.field} ${styles.fullWidth}`}>
                      <label htmlFor="partner-email">
                        Email address <span>*</span>
                      </label>
                      <input
                        id="partner-email"
                        name="email"
                        type="email"
                        placeholder="Enter your email address"
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div className={`${styles.field} ${styles.fullWidth}`}>
                      <label htmlFor="partner-profession">
                        Designation / Profession <span>*</span>
                      </label>
                      <select
                        id="partner-profession"
                        name="profession"
                        defaultValue=""
                        required
                      >
                        <option value="" disabled>
                          Select your designation or profession
                        </option>
                        {professions.map((profession) => (
                          <option key={profession} value={profession}>
                            {profession === "Company Secretry"
                              ? "Company Secretary"
                              : profession}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={`${styles.field} ${styles.fullWidth}`}>
                      <label htmlFor="partner-address">
                        Address <span>*</span>
                      </label>
                      <textarea
                        id="partner-address"
                        name="address"
                        rows={4}
                        placeholder="Enter your full address"
                        autoComplete="street-address"
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formFooter}>
                    <p>
                      By submitting this form, you are expressing interest
                      in a potential professional association.
                    </p>

                    <button type="submit" className={styles.submitButton}>
                      Submit Partnership Enquiry
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
