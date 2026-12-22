
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import styles from "./page.module.css";

const professions = [
  "Lawyer",
  "Chartered Accountant",
  "Company Secretary",
  "Professional",
  "Consultant",
  "Other",
];

const partnerTypes = [
  {
    icon: Scale,
    title: "Legal Professionals",
    description: "Advocates, law firms and legal practitioners.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Financial Professionals",
    description: "Chartered accountants and financial consultants.",
  },
  {
    icon: Landmark,
    title: "Corporate Professionals",
    description: "Company secretaries and business advisors.",
  },
  {
    icon: Users,
    title: "Independent Consultants",
    description: "Professionals with relevant industry expertise.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const },
  },
};

export default function PartnerWithUsPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Connect the enquiry API before enabling live submissions.
    setSubmitted(true);
  }

  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBackground} aria-hidden="true" />
        <div className={styles.heroGrid} aria-hidden="true" />

        <div className={styles.heroInner}>
          <motion.div
            className={styles.heroCopy}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
              THE LAW BRIDGE CAPITAL NETWORK
            </span>

            <h1>
              Stronger
              <br />
              Together.
              <br />
              <span>Built on Trust.</span>
            </h1>

            <p className={styles.heroDescription}>
              Strong professional relationships create opportunities
              for meaningful collaboration. Connect with Law Bridge
              Capital and explore the possibilities of working together.
            </p>

            <div className={styles.heroActions}>
              <a href="#partner-form" className={styles.primaryButton}>
                Become a Partner
                <ArrowRight size={17} />
              </a>

              <a href="#partner-network" className={styles.textLink}>
                Explore our network
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className={styles.heroFootnote}>
              <ShieldCheck size={17} />
              <span>
                Professional integrity. Independent collaboration.
              </span>
            </div>
          </motion.div>
        </div>

        <div className={styles.heroBottom}>
          <span>01 — PROFESSIONAL PARTNERSHIPS</span>
          <span>LAW BRIDGE CAPITAL</span>
        </div>
      </section>

      {/* PARTNER NETWORK */}
      <section className={styles.networkSection} id="partner-network">
        <div className={styles.networkInner}>
          <motion.div
            className={styles.networkIntro}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <span className={styles.sectionLabel}>
              WHO CAN PARTNER WITH US
            </span>

            <h2>
              Different expertise.
              <br />
              <span>A common purpose.</span>
            </h2>

            <p>
              We welcome enquiries from professionals and organisations
              interested in exploring a potential association with
              Law Bridge Capital.
            </p>

            <div className={styles.networkStatement}>
              <span />
              <p>
                Meaningful professional connections begin with
                shared values.
              </p>
            </div>
          </motion.div>

          <div className={styles.partnerGrid}>
            {partnerTypes.map((partner, index) => {
              const Icon = partner.icon;

              return (
                <motion.article
                  key={partner.title}
                  className={styles.partnerCard}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  whileHover={{ y: -5 }}
                >
                  <div className={styles.cardTop}>
                    <div className={styles.partnerIcon}>
                      <Icon size={23} strokeWidth={1.6} />
                    </div>

                    <span className={styles.cardNumber}>
                      0{index + 1}
                    </span>
                  </div>

                  <h3>{partner.title}</h3>
                  <p>{partner.description}</p>

                  <div className={styles.cardArrow}>
                    <ArrowUpRight size={17} />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <div className={styles.sectionIndex}>02 / OUR NETWORK</div>
      </section>

      {/* PARTNERSHIP FORM */}
      <section className={styles.formSection} id="partner-form">
        <div className={styles.formInner}>
          <motion.div
            className={styles.formIntro}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
          >
            <span className={styles.sectionLabel}>
              START A CONVERSATION
            </span>

            <h2>
              Let's explore
              <br />
              <span>a partnership.</span>
            </h2>

            <p>
              Tell us a little about yourself and your professional
              background. Our team can review your enquiry and
              determine the appropriate next steps.
            </p>

            <div className={styles.formTrust}>
              <div className={styles.trustIcon}>
                <ShieldCheck size={21} />
              </div>

              <div>
                <strong>Built on professional trust</strong>
                <span>
                  Your details help us understand your enquiry
                  and professional background.
                </span>
              </div>
            </div>

            <div className={styles.formContactLine}>
              <span />
              <p>LAW BRIDGE CAPITAL · PARTNER ENQUIRIES</p>
            </div>
          </motion.div>

          <motion.div
            className={styles.formCard}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
          >
            {submitted ? (
              <div className={styles.successState} role="status">
                <div className={styles.successIcon}>
                  <Check size={27} />
                </div>

                <span className={styles.sectionLabel}>
                  ENQUIRY COMPLETED
                </span>

                <h3>Thank you for your interest.</h3>

                <p>
                  Your form has been completed, but it has not yet
                  been sent to Law Bridge Capital. Online submission
                  will be enabled after the backend is connected.
                </p>

                <button
                  type="button"
                  className={styles.submitButton}
                  onClick={() => setSubmitted(false)}
                >
                  Back to Form
                  <ArrowRight size={17} />
                </button>
              </div>
            ) : (
              <>
                <div className={styles.formHeading}>
                  <div>
                    <span className={styles.formStep}>
                      PARTNER REGISTRATION
                    </span>
                    <h3>Partner enquiry form</h3>
                  </div>

                  <span className={styles.requiredLabel}>
                    * Required
                  </span>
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
                        placeholder="Your full name"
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
                        placeholder="Your contact number"
                        autoComplete="tel"
                        pattern="[+0-9() .-]{7,20}"
                        title="Enter a valid contact number"
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="partner-email">
                        Email address <span>*</span>
                      </label>

                      <input
                        id="partner-email"
                        name="email"
                        type="email"
                        placeholder="Your email address"
                        autoComplete="email"
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="partner-profession">
                        Profession <span>*</span>
                      </label>

                      <select
                        id="partner-profession"
                        name="profession"
                        defaultValue=""
                        required
                      >
                        <option value="" disabled>
                          Select your profession
                        </option>

                        {professions.map((profession) => (
                          <option key={profession} value={profession}>
                            {profession}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div
                      className={`${styles.field} ${styles.fullWidth}`}
                    >
                      <label htmlFor="partner-address">
                        Address <span>*</span>
                      </label>

                      <textarea
                        id="partner-address"
                        name="address"
                        rows={2}
                        placeholder="Your professional or correspondence address"
                        autoComplete="street-address"
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.formFooter}>
                    <p>
                      Submission expresses interest in a potential
                      professional association and does not constitute
                      a formal engagement.
                    </p>

                    <button
                      type="submit"
                      className={styles.submitButton}
                    >
                      Submit Enquiry
                      <ArrowRight size={17} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </div>

        <div className={styles.sectionIndex}>03 / GET IN TOUCH</div>
      </section>
    </main>
  );
}
