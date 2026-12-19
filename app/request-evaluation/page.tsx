
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "./page.module.css";

const services = [
  "Legal Funding",
  "Underwriting and Due Diligence",
  "Bridgescore™ Credit Intelligence",
  "Business Protection System™",
];

const claimAmounts = [
  "Below ₹5 lakh",
  "₹5 lakh to ₹10 lakh",
  "₹10 lakh to ₹50 lakh",
  "₹50 lakh to ₹1 crore",
  "Above ₹1 crore",
];

export default function RequestEvaluationPage() {
  const [service, setService] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // The form UI is ready. Backend submission will be connected separately.
    setSubmitted(true);
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Link href="/" className={styles.backLink}>
          ← Back to Home
        </Link>

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>LAW BRIDGE CAPITAL</span>
          <h1>Request an Evaluation</h1>
          <p>
            Tell us about your business and requirements. Our team can then
            understand your needs and determine the appropriate next steps.
          </p>
        </div>
      </section>

      <section className={styles.formSection}>
        <div className={styles.formCard}>
          {submitted ? (
            <div className={styles.successState} role="status">
              <div className={styles.successIcon}>✓</div>
              <h2>Thank you for your enquiry</h2>
              <p>
                Your form has been completed in this session. Online delivery
                to our team will be enabled when the backend is connected.
              </p>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={() => setSubmitted(false)}
              >
                Back to Form
              </button>
            </div>
          ) : (
            <>
              <div className={styles.formHeading}>
                <div>
                  <h2>Tell us about your requirements</h2>
                  <p>
                    Fields marked with <span>*</span> are required.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className={styles.formGrid}>
                  <div className={styles.field}>
                    <label htmlFor="fullName">Full name *</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="companyName">Company name *</label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      placeholder="Enter your company name"
                      autoComplete="organization"
                      required
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="industry">Industry type *</label>
                    <select id="industry" name="industry" required defaultValue="">
                      <option value="" disabled>
                        Select your industry
                      </option>
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="Technology">Technology</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Real Estate">Real Estate</option>
                      <option value="Infrastructure">Infrastructure</option>
                      <option value="Retail and E-commerce">
                        Retail and E-commerce
                      </option>
                      <option value="Financial Services">
                        Financial Services
                      </option>
                      <option value="Professional Services">
                        Professional Services
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="phone">Phone number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      autoComplete="tel"
                      required
                      pattern="[+0-9() .-]{7,20}"
                      title="Enter a valid phone number"
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="email">Work email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="name@company.com"
                      autoComplete="email"
                      required
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="service">Service required</label>
                    <select
                      id="service"
                      name="service"
                      value={service}
                      onChange={(event) => setService(event.target.value)}
                    >
                      <option value="">Select a service (optional)</option>
                      {services.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  {service === "Legal Funding" && (
                    <div className={`${styles.field} ${styles.fullWidth}`}>
                      <label htmlFor="claimAmount">Claim amount *</label>
                      <select
                        id="claimAmount"
                        name="claimAmount"
                        required
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select your claim amount
                        </option>
                        {claimAmounts.map((amount) => (
                          <option key={amount} value={amount}>
                            {amount}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className={`${styles.field} ${styles.fullWidth}`}>
                    <label htmlFor="description">
                      Tell us more <span>(optional)</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={5}
                      placeholder="Briefly describe your requirements, business needs, or any relevant details."
                    />
                  </div>
                </div>

                <div className={styles.formFooter}>
                  <p>
                    Please provide accurate contact information so our team
                    can understand your enquiry.
                  </p>
                  <button type="submit" className={styles.primaryButton}>
                    Submit Evaluation Request <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
