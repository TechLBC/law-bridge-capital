
"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./ServiceSection.module.css";


const services = [
  {
    number: "01",
    eyebrow: "LEGAL FUNDING SOLUTIONS",
    title: "Legal Process Funding",
    description:
      "Law Bridge Capital evaluates and funds eligible litigation, arbitration, insolvency, enforcement and commercial recovery matters through a disciplined, risk-led process.",
    visual: "funding",
    href: "/services/legal-process-funding",
  },
    {
    number: "02",
    eyebrow: "INSURANCE DISPUTE FUNDING",
    title: "Insurance Claim Funding",
    description:
      "Law Bridge Capital extends legal process funding to eligible disputed insurance claims across sectors. Whether a claim has been rejected, remains unpaid or has been settled for a disputed amount, we assess the merits and can fund agreed legal expenses on a non-recourse basis.",
    visual: "insurance",
    href: "/services/insurance-claim-funding",
  },
    {
    number: "03",
    eyebrow: "BUSINESS PROTECTION",
    title: "B.R.I.D.G.E. Service",
    description:
      "A business protection service that helps companies strengthen commercial agreements, business policies, trade documentation and dispute escalation procedures.",
    visual: "bridge",
    href: "/services/business-protection-system",
  },
  {
    number: "04",
    eyebrow: "RESEARCH & INFORMATION",
    title: "Our Reports",
    description:
      "Need funding, a recovery roadmap or information about a business or individual? Find the report that answers your question, with a clear guide to its purpose and coverage.",
    visual: "reports",
    href: "/reports",
  },


];


export default function ServicesSection() {
  const [activeService, setActiveService] = useState(0);
  const active = services[activeService];

  return (
    <section id="our-services" className={styles.servicesSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <div className={styles.eyebrow}>
              <span />
              OUR SERVICES
            </div>

            <h2>
              Capital for complex matters.
              <br />
              <em>Intelligence for what comes next.</em>
            </h2>
          </div>

          <Link href="/services" className={styles.allServices}>
            ALL SERVICES <span>↗</span>
          </Link>
        </div>

        <div className={styles.navigator}>
          <div className={styles.serviceIndex}>
            <p className={styles.indexLabel}>EXPLORE OUR EXPERTISE</p>

            <div className={styles.options}>
              {services.map((service, index) => (
                <button
                  key={service.number}
                  type="button"
                  className={`${styles.serviceOption} ${
                    activeService === index ? styles.activeOption : ""
                  }`}
                  onClick={() => setActiveService(index)}
                  aria-pressed={activeService === index}
                >
                  <span className={styles.optionNumber}>
                    {service.number}
                  </span>

                  <span className={styles.optionTitle}>
                    {service.title}
                  </span>

                  <span className={styles.optionArrow}>↗</span>
                </button>
              ))}
            </div>

            <div className={styles.progressTrack}>
              <span
                style={{
                  width: `${((activeService + 1) / services.length) * 100}%`,
                }}
              />
            </div>

            <p className={styles.indexFooter}>
              {String(activeService + 1).padStart(2, "0")} / 04
              <span>SELECT A SERVICE TO EXPLORE</span>
            </p>
          </div>

          <div className={styles.featurePanel}>
            <div className={styles.featureGrid} />
            <div className={styles.featureOrb} />
            <div className={styles.featureRings}>
              <span />
              <span />
              <span />
            </div>

            <span className={styles.featureWatermark}>
              {active.number}
            </span>

            <div className={styles.featureContent} key={active.number}>
              <span className={styles.featureEyebrow}>
                {active.eyebrow}
              </span>

              <h3>{active.title}</h3>

              <p>{active.description}</p>

              <Link href={active.href} className={styles.exploreLink}>
                EXPLORE SERVICE <span>↗</span>
              </Link>
            </div>

            <div className={styles.panelCoordinates}>
              LAW BRIDGE CAPITAL <span>•</span> STRATEGIC LEGAL FUNDING
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
