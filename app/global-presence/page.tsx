"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import styles from "./page.module.css";

interface Country {
  name: string;
  region: string;
  detail?: string;
  flag: string;
  x: string;
  y: string;
  width: string;
  height: string;
}

const countries: Country[] = [
  {
    name: "Malaysia",
    region: "Asia",
    flag: "https://flagcdn.com/w320/my.png",
    x: "5%",
    y: "5%",
    width: "30%",
    height: "18%",
  },
  {
    name: "Thailand",
    region: "Asia",
    flag: "https://flagcdn.com/w320/th.png",
    x: "35%",
    y: "5%",
    width: "28%",
    height: "18%",
  },
  {
    name: "Sri Lanka",
    region: "Asia",
    flag: "https://flagcdn.com/w320/lk.png",
    x: "63%",
    y: "5%",
    width: "30%",
    height: "18%",
  },
  {
    name: "Singapore",
    region: "Asia",
    flag: "https://flagcdn.com/w320/sg.png",
    x: "8%",
    y: "23%",
    width: "25%",
    height: "18%",
  },
  {
    name: "India",
    region: "Asia",
    detail: "Core Base",
    flag: "https://flagcdn.com/w320/in.png",
    x: "65%",
    y: "23%",
    width: "27%",
    height: "18%",
  },
  {
    name: "Oman",
    region: "Middle East",
    flag: "https://flagcdn.com/w320/om.png",
    x: "33%",
    y: "23%",
    width: "32%",
    height: "18%",
  },
  {
    name: "United Arab Emirates",
    region: "Middle East",
    detail: "Dubai",
    flag: "https://flagcdn.com/w320/ae.png",
    x: "5%",
    y: "41%",
    width: "30%",
    height: "18%",
  },
  {
    name: "Saudi Arabia",
    region: "Middle East",
    flag: "https://flagcdn.com/w320/sa.png",
    x: "35%",
    y: "41%",
    width: "28%",
    height: "18%",
  },
  {
    name: "Iran",
    region: "Middle East",
    flag: "https://flagcdn.com/w320/ir.png",
    x: "63%",
    y: "41%",
    width: "30%",
    height: "18%",
  },
  {
    name: "United Kingdom",
    region: "Europe",
    detail: "London",
    flag: "https://flagcdn.com/w320/gb.png",
    x: "8%",
    y: "59%",
    width: "25%",
    height: "18%",
  },
  {
    name: "Ireland",
    region: "Europe",
    flag: "https://flagcdn.com/w320/ie.png",
    x: "33%",
    y: "59%",
    width: "32%",
    height: "18%",
  },
  {
    name: "Netherlands",
    region: "Europe",
    flag: "https://flagcdn.com/w320/nl.png",
    x: "65%",
    y: "59%",
    width: "27%",
    height: "18%",
  },
  {
    name: "Bulgaria",
    region: "Europe",
    flag: "https://flagcdn.com/w320/bg.png",
    x: "5%",
    y: "77%",
    width: "30%",
    height: "18%",
  },
  {
    name: "Russia",
    region: "Europe",
    flag: "https://flagcdn.com/w320/ru.png",
    x: "35%",
    y: "77%",
    width: "28%",
    height: "18%",
  },
  {
    name: "Canada",
    region: "North America",
    flag: "https://flagcdn.com/w320/ca.png",
    x: "63%",
    y: "77%",
    width: "30%",
    height: "18%",
  },
  {
    name: "Mauritius",
    region: "Africa",
    flag: "https://flagcdn.com/w320/mu.png",
    x: "36%",
    y: "92%",
    width: "28%",
    height: "8%",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Legal Process Funding",
    description:
      "Structured funding solutions for eligible legal proceedings, subject to assessment and applicable requirements.",
    tag: "FUNDING",
  },
  {
    number: "02",
    title: "Credit Intelligence",
    description:
      "Financial and credit assessments to support informed lending, partnership and investment decisions.",
    tag: "INTELLIGENCE",
  },
  {
    number: "03",
    title: "Case Underwriting",
    description:
      "Legal underwriting and risk assessment for commercial cases, supported by due diligence and structured analysis.",
    tag: "DUE DILIGENCE",
  },
  {
    number: "04",
    title: "Consultancy & Compliance",
    description:
      "Consultancy and compliance support shaped around the requirements and circumstances of each engagement.",
    tag: "CONSULTANCY",
  },
];

const principles = [
  {
    number: "01",
    title: "India-rooted perspective",
    description:
      "Law Bridge Capital is based in Mumbai, with an active footprint across India, Asia, the Middle East, Europe, Canada and Africa.",
  },
  {
    number: "02",
    title: "Jurisdiction-aware thinking",
    description:
      "Cross-border matters can involve different legal systems, documentation requirements and commercial considerations. Each matter requires its own assessment.",
  },
  {
    number: "03",
    title: "Collaborative approach",
    description:
      "The scope of each engagement depends on the requirements and circumstances of the matter. Legal representation, where required, is provided by independent advocates or law firms engaged directly by clients.",
  },
];

export default function GlobalPresencePage() {
  const [activeCountry, setActiveCountry] = useState<Country | null>(null);

  function handleCountryClick(country: Country) {
    setActiveCountry((current) =>
      current?.name === country.name ? null : country,
    );
  }

  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroImage} aria-hidden="true" />
        <div className={styles.heroShade} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroTopline}>
            <span>LAW BRIDGE CAPITAL</span>
            <span>INDIA / INTERNATIONAL OUTLOOK</span>
          </div>

          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>GLOBAL PRESENCE</p>

            <h1>
              Global reach.
              <br />
              <em>Strategic network.</em>
            </h1>

            <div className={styles.heroBottom}>
              <p className={styles.heroDescription}>
                Law Bridge Capital operates through a diverse and strategically
                positioned international network, facilitating cross-border
                legal process funding, dispute resolution and financial
                consulting solutions.
              </p>

              <Link href="#explore-network" className={styles.heroLink}>
                EXPLORE OUR NETWORK
                <span aria-hidden="true">↘</span>
              </Link>
            </div>
          </div>

          <div className={styles.heroFooter}>
            <span>01 / A CONNECTED WORLD</span>
            <span>INDIA-ROOTED · INTERNATIONALLY MINDED</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className={styles.intro} id="our-approach">
        <div className={styles.sectionMarker}>
          <span>01</span>
          <span>OUR INTERNATIONAL FOOTPRINT</span>
          <span className={styles.markerLine} />
        </div>

        <div className={styles.introGrid}>
          <h2>
            Connected
            <br />
            <em>beyond borders.</em>
          </h2>

          <div className={styles.introCopy}>
            <p className={styles.introLead}>
              Law Bridge Capital is a global leader in Legal Process Funding
              and strategic expertise consultancy, based in Mumbai with an
              active footprint across India, Asia, the Middle East, Europe,
              Canada and Africa.
            </p>

            <p>
              Our international perspective supports our work across legal
              process funding, dispute resolution and financial consulting,
              with attention to the context and requirements of each matter.
            </p>

            <p>
              Explore the countries represented in our network below. Select a
              flag to view its country and regional details.
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE FLAG NETWORK */}
      <section
        className={`${styles.worldSection} ${styles.networkSection}`}
        id="explore-network"
        aria-labelledby="network-heading"
      >
        <div className={styles.networkHeader}>
          <div className={styles.sectionMarker}>
            <span>02</span>
            <span>EXPLORE OUR NETWORK</span>
            <span className={styles.markerLine} />
          </div>

          <div className={styles.networkHeading}>
            <h2 id="network-heading">
              One network.
              <br />
              <em>Multiple perspectives.</em>
            </h2>

            <p>
              Explore our international footprint. Hover over a flag or select
              it to bring that country into focus.
            </p>
          </div>
        </div>

        <div className={styles.networkStage}>
          <div className={styles.networkStageGlow} aria-hidden="true" />

          <div className={styles.networkStageTop}>
            <span>LAW BRIDGE CAPITAL</span>
            <span>INTERNATIONAL NETWORK / 16 COUNTRIES</span>
          </div>

          <div className={styles.flagLogoWrapper}>
            <div className={styles.flagLogo}>
              {countries.map((country, index) => {
                const isActive = activeCountry?.name === country.name;

                const flagStyle = {
                  "--flag-x": country.x,
                  "--flag-y": country.y,
                  "--flag-width": country.width,
                  "--flag-height": country.height,
                  "--flag-index": index,
                  backgroundImage: `url("${country.flag}")`,
                } as CSSProperties;

                return (
                  <button
                    key={country.name}
                    type="button"
                    className={[
                      styles.flagRegion,
                      isActive ? styles.activeFlag : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={flagStyle}
                    onMouseEnter={() => setActiveCountry(country)}
                    onMouseLeave={() => setActiveCountry(null)}
                    onFocus={() => setActiveCountry(country)}
                    onBlur={() => setActiveCountry(null)}
                    onClick={() => handleCountryClick(country)}
                    aria-label={`${country.name}, ${country.region}${
                      country.detail ? `, ${country.detail}` : ""
                    }`}
                    aria-pressed={isActive}
                  >
                    <span className={styles.flagRegionOverlay} />
                    <span className={styles.flagCountryName}>
                      {country.name}
                    </span>
                  </button>
                );
              })}

              <div className={styles.networkLogo} aria-hidden="true">
                <Image
                  src="/images/lbc-logo-mark.png"
                  alt=""
                  fill
                  sizes="(max-width: 760px) 200px, 360px"
                  className={styles.logoOutline}
                />
              </div>
            </div>
          </div>

          <div className={styles.activeCountryPanel} aria-live="polite">
            <span className={styles.activeCountryLabel}>
              {activeCountry ? "SELECTED JURISDICTION" : "GLOBAL JURISDICTION"}
            </span>

            <div className={styles.activeCountryName}>
              {activeCountry ? activeCountry.name : "Explore Our Network"}
            </div>

            <div className={styles.activeCountryRegion}>
              {activeCountry
                ? `${activeCountry.region}${
                    activeCountry.detail ? ` · ${activeCountry.detail}` : ""
                  }`
                : "Hover over or select a flag"}
            </div>
          </div>

          <div className={styles.networkStageBottom}>
            <span>INDIA-BASED</span>
            <span className={styles.worldBottomLine} />
            <span>INTERNATIONALLY MINDED</span>
          </div>
        </div>

        <div className={styles.worldCaption}>
          <span>FIG. 01</span>
          <p>
            Select a flag to explore the country labels and regional groupings
            represented in this network visual.
          </p>
        </div>

        <div className={styles.networkRegions}>
          <div className={styles.networkRegionHeading}>
            <span>NETWORK OVERVIEW</span>
            <p>Countries grouped by region</p>
          </div>

          <div className={styles.networkRegionGrid}>
            {[
              {
                title: "Asia",
                names: "India, Malaysia, Thailand, Sri Lanka, Singapore",
              },
              {
                title: "Middle East",
                names: "Oman, United Arab Emirates, Saudi Arabia, Iran",
              },
              {
                title: "Europe",
                names: "United Kingdom, Ireland, Netherlands, Bulgaria, Russia",
              },
              {
                title: "Other regions",
                names: "Canada, Mauritius",
              },
            ].map((region) => (
              <div className={styles.networkRegionItem} key={region.title}>
                <span>{region.title}</span>
                <p>{region.names}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS OF FOCUS */}
      <section className={styles.capabilities}>
        <div className={styles.sectionMarker}>
          <span>03</span>
          <span>AREAS OF FOCUS</span>
          <span className={styles.markerLine} />
        </div>

        <div className={styles.capabilitiesHeading}>
          <h2>
            Expertise where
            <br />
            <em>it matters most.</em>
          </h2>

          <p>
            Law Bridge Capital&apos;s services span funding, financial
            intelligence, underwriting and consultancy. The scope of each
            engagement depends on the matter and its requirements.
          </p>
        </div>

        <div className={styles.capabilityGrid}>
          {capabilities.map((item) => (
            <article className={styles.capabilityCard} key={item.number}>
              <div className={styles.cardTop}>
                <span>{item.number}</span>
                <span className={styles.cardArrow} aria-hidden="true">
                  ↗
                </span>
              </div>

              <p className={styles.cardTag}>{item.tag}</p>
              <h3>{item.title}</h3>

              <p className={styles.cardDescription}>{item.description}</p>
              <div className={styles.cardRule} />
            </article>
          ))}
        </div>
      </section>

      {/* APPROACH */}
      <section className={styles.approach}>
        <div className={styles.approachIntro}>
          <div className={styles.sectionMarker}>
            <span>04</span>
            <span>OUR PERSPECTIVE</span>
            <span className={styles.markerLine} />
          </div>

          <h2>
            Clarity across
            <br />
            <em>jurisdictions.</em>
          </h2>

          <p>
            An international dimension can add complexity. Our approach begins
            with understanding the business context and the requirements of
            each matter.
          </p>
        </div>

        <div className={styles.principles}>
          {principles.map((item) => (
            <article className={styles.principle} key={item.number}>
              <span className={styles.principleNumber}>{item.number}</span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className={styles.principleArrow} aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className={styles.contactSection}>
        <div className={styles.contactPanel}>
          <div className={styles.contactEyebrow}>
            <span>05 / START A CONVERSATION</span>
            <span>LAW BRIDGE CAPITAL</span>
          </div>

          <h2>
            Does your business
            <br />
            extend <em>beyond borders?</em>
          </h2>

          <div className={styles.contactBottom}>
            <p>
              Tell us about your business requirements and international
              interests. We can discuss the nature of your enquiry and
              appropriate next steps.
            </p>

            <Link href="/request-evaluation" className={styles.contactButton}>
              DISCUSS YOUR REQUIREMENTS
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className={styles.disclaimer}>
        <span aria-hidden="true">i</span>
        <p>
          Law Bridge Capital operates as an independent Legal Process Funding
          and Consultancy organization. It is neither a law firm nor a provider
          of legal advice or representation. Any legal representation required
          is carried out by independent advocates or law firms engaged directly
          by clients.
        </p>
      </section>
    </main>
  );
}