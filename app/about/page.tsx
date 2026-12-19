
"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./about.module.css";

export default function AboutPage() {
  const [activeOpportunity, setActiveOpportunity] = useState(0);

  const opportunities = [
    {
      number: "01",
      title: "Global Access",
      description:
        "We identify and navigate opportunities across strategically important markets, connecting businesses, capital and expertise beyond traditional boundaries.",
      detail:
        "A global perspective allows us to recognise connections and possibilities that may otherwise remain unseen.",
    },
    {
      number: "02",
      title: "Strategic Connections",
      description:
        "Our network brings together meaningful relationships, specialised knowledge and the right people to support complex opportunities.",
      detail:
        "We focus on creating connections that have long-term strategic value.",
    },
    {
      number: "03",
      title: "Cross-Border Perspective",
      description:
        "Operating across jurisdictions enables us to understand opportunities within a broader international context.",
      detail:
        "We help navigate environments where markets, people and opportunities intersect.",
    },
    {
      number: "04",
      title: "Long-Term Value",
      description:
        "We look beyond immediate transactions to build relationships and opportunities designed around sustainable, long-term outcomes.",
      detail:
        "Our approach is guided by perspective, patience and strategic thinking.",
    },
  ];

  return (
    <main className={styles.aboutPage}>
      {/* ABOUT HERO */}
      <section className={styles.aboutHero}>
        <div className={styles.aboutHeroGrid} />
        <div className={styles.aboutHeroGlow} />

        <div className={styles.aboutHeroContainer}>
          <div className={styles.aboutHeroContent}>
            <p className={styles.aboutHeroLabel}>
              ABOUT LAW BRIDGE CAPITAL
            </p>

            <h1>
              Building Confidence Through
              <br />
              <span>Intelligence, Strategy and Trust.</span>
            </h1>

            <p className={styles.aboutHeroDescription}>
              We help businesses and claimants make consequential legal and
              commercial decisions with a clearer understanding of merit, risk,
              recoverability and capital exposure.
            </p>
          </div>

          <div className={styles.aboutHeroFooter}>
            <div>
              <span>OUR APPROACH</span>
              <p>
                Strategic thinking.
                <br />
                Structured execution.
              </p>
            </div>

            <div>
              <span>OUR PERSPECTIVE</span>
              <p>
                Connecting opportunities
                <br />
                beyond borders.
              </p>
            </div>
          </div>
        </div>

        <div className={styles.aboutScrollIndicator}>
          <span>SCROLL TO EXPLORE</span>
          <span className={styles.aboutScrollArrow}>↓</span>
        </div>
      </section>

      {/* ABOUT INTRODUCTION */}
      <section
        id="who-we-are"
        className={styles.aboutIntroduction}
      >
        <div className={styles.aboutIntroductionContainer}>
          <div className={styles.aboutIntroductionLabel}>
            <span />
            <p>WHO WE ARE</p>
          </div>

          <div className={styles.aboutIntroductionContent}>
            <div className={styles.aboutIntroductionHeading}>
              <h2>
                More than
                <br />
                <span>capital.</span>
              </h2>
            </div>

            <div className={styles.aboutIntroductionCopy}>
              <p className={styles.aboutIntroductionLead}>
                Law Bridge Capital is built around a simple belief: complex
                opportunities require more than financial resources.
              </p>

              <p>
                They require perspective, structure and the ability to
                understand what lies beyond the immediate transaction.
              </p>

              <p>
                We bring together strategic thinking, intelligent
                decision-making and carefully structured solutions to help
                navigate opportunities in an increasingly complex global
                environment.
              </p>

              <div className={styles.aboutPrinciples}>
                <div className={styles.aboutPrinciple}>
                  <span>01</span>
                  <div>
                    <h3>Strategic Perspective</h3>
                    <p>
                      Looking beyond the immediate opportunity to understand
                      the wider landscape.
                    </p>
                  </div>
                </div>

                <div className={styles.aboutPrinciple}>
                  <span>02</span>
                  <div>
                    <h3>Structured Thinking</h3>
                    <p>
                      Bringing clarity and discipline to complex decisions and
                      environments.
                    </p>
                  </div>
                </div>

                <div className={styles.aboutPrinciple}>
                  <span>03</span>
                  <div>
                    <h3>Global Perspective</h3>
                    <p>
                      Connecting opportunities, people and jurisdictions
                      beyond traditional borders.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VISION */}
      <section
        id="our-vision"
        className={styles.aboutVision}
      >
        <div className={styles.aboutVisionBackground}>
          <div className={styles.aboutVisionGrid} />
          <div className={styles.aboutVisionLight} />
        </div>

        <div className={styles.aboutVisionContainer}>
          <div className={styles.aboutVisionLabel}>
            <span />
            <p>OUR VISION</p>
          </div>

          <div className={styles.aboutVisionContent}>
            <h2>
              <span>We believe</span>
              <span>opportunity is</span>
              <span className={styles.aboutVisionHighlight}>
                created through
              </span>
              <span className={styles.aboutVisionHighlight}>
                perspective.
              </span>
            </h2>

            <div className={styles.aboutVisionFooter}>
              <p>
                Our vision is to create a platform where strategic insight,
                capital and global connectivity come together to unlock
                meaningful possibilities.
              </p>

              <div className={styles.aboutVisionNumber}>
                <span>LBC</span>
                <span>01 / VISION</span>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* CORE VALUES */}
      <section id="core-values" className={styles.coreValues}>
        <div className={styles.coreValuesContainer}>
          <div className={styles.coreValuesHeader}>
            <div className={styles.coreValuesLabel}>
              <span />
              <p>OUR CORE VALUES</p>
            </div>

            <h2>
              The principles
              <br />
              <span>behind everything.</span>
            </h2>

            <p className={styles.coreValuesIntro}>
              The foundation of every relationship, every decision
              and every opportunity we pursue.
            </p>
          </div>

          <div className={styles.valuesGrid}>
            <article className={`${styles.valueCard} ${styles.valueCardFeatured}`}>
              <span className={styles.valueNumber}>01 / 04</span>
              <span className={styles.valueIcon}>✳</span>
              <div className={styles.valueCardContent}>
                <h3>Expertise</h3>
                <p>
                  We bring deep market knowledge, strategic thinking and
                  specialised expertise to every opportunity we evaluate
                  and every relationship we build.
                </p>
              </div>
              <span className={styles.valueWatermark}>01</span>
            </article>

            <article className={styles.valueCard}>
              <span className={styles.valueNumber}>02</span>
              <span className={styles.valueIcon}>◈</span>
              <div className={styles.valueCardContent}>
                <h3>Transparency</h3>
                <p>
                  We believe meaningful relationships are built through
                  clarity, open communication and a straightforward
                  approach to every engagement.
                </p>
              </div>
              <span className={styles.valueWatermark}>02</span>
            </article>

            <article className={styles.valueCard}>
              <span className={styles.valueNumber}>03</span>
              <span className={styles.valueIcon}>◇</span>
              <div className={styles.valueCardContent}>
                <h3>Independence</h3>
                <p>
                  Our independent perspective allows us to think freely,
                  assess opportunities objectively and act with the
                  interests of our clients at the centre of every decision.
                </p>
              </div>
              <span className={styles.valueWatermark}>03</span>
            </article>

            <article className={`${styles.valueCard} ${styles.valueCardIntegrity}`}>
              <span className={styles.valueNumber}>04</span>
              <span className={styles.valueIcon}>✧</span>
              <div className={styles.valueCardContent}>
                <h3>Integrity</h3>
                <p>
                  We operate with responsibility, discretion and a
                  commitment to doing what is right, creating trust
                  that extends beyond a single transaction.
                </p>
              </div>
              <span className={styles.valueWatermark}>04</span>
            </article>
          </div>
        </div>
      </section>



      {/* THE OPPORTUNITY */}
      <section
        id="opportunity"
        className={styles.opportunitySection}
      >
        <div className={styles.opportunityContainer}>
          <div className={styles.opportunityExperience}>
            <div className={styles.opportunityLeft}>
              <div className={styles.opportunityHeader}>
                <div className={styles.opportunityLabel}>
                  <span />
                  <p>THE OPPORTUNITY</p>
                </div>

                <h2>
                  Possibility
                  <br />
                  <span>without boundaries.</span>
                </h2>
              </div>

              <div className={styles.opportunityList}>
                {opportunities.map((opportunity, index) => (
                  <button
                    key={opportunity.number}
                    type="button"
                    className={`
                      ${styles.opportunityItem}
                      ${
                        activeOpportunity === index
                          ? styles.activeOpportunity
                          : ""
                      }
                    `}
                    onMouseEnter={() => setActiveOpportunity(index)}
                    onFocus={() => setActiveOpportunity(index)}
                    onClick={() => setActiveOpportunity(index)}
                  >
                    <span className={styles.opportunityNumber}>
                      {opportunity.number}
                    </span>

                    <span className={styles.opportunityTitle}>
                      {opportunity.title}
                    </span>

                    <span className={styles.opportunityArrow}>↗</span>
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.opportunityPanel}>
              <div
                key={opportunities[activeOpportunity].number}
                className={styles.opportunityPanelInner}
              >
                <span className={styles.opportunityPanelNumber}>
                  {opportunities[activeOpportunity].number}
                </span>

                <h3>{opportunities[activeOpportunity].title}</h3>

                <p>{opportunities[activeOpportunity].description}</p>

                <div className={styles.opportunityDetail}>
                  {opportunities[activeOpportunity].detail}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT DRIVES US */}
      <section
        id="what-drives-us"
        className={styles.drivesSection}
      >
        <div className={styles.drivesContainer}>
          <div className={styles.drivesHeader}>
            <div className={styles.drivesLabel}>
              <span />
              <p>WHAT DRIVES US</p>
            </div>

            <h2>
              Built with
              <br />
              <span>purpose.</span>
            </h2>
          </div>

          <div className={styles.drivesPanels}>
            <article className={styles.drivePanel}>
              <div className={styles.drivePanelNumber}>01</div>

              <div className={styles.drivePanelContent}>
                <div className={styles.drivePanelTop}>
                  <span>OUR MISSION</span>
                  <span className={styles.drivePanelArrow}>↗</span>
                </div>

                <h3>
                  What
                  <br />
                  <span>we do.</span>
                </h3>

                <div className={styles.drivePanelDescription}>
                  <p>
                    To help businesses act on strong opportunities through 
                    intelligent funding, disciplined evaluation and responsible 
                    commercial strategy.
                  </p>
                </div>
              </div>

              <div className={styles.drivePanelBackground}>M</div>
            </article>

            <article
              className={`${styles.drivePanel} ${styles.drivePanelVision}`}
            >
              <div className={styles.drivePanelNumber}>02</div>

              <div className={styles.drivePanelContent}>
                <div className={styles.drivePanelTop}>
                  <span>OUR VISION</span>
                  <span className={styles.drivePanelArrow}>↗</span>
                </div>

                <h3>
                  Where
                  <br />
                  <span>we&apos;re going.</span>
                </h3>

                <div className={styles.drivePanelDescription}>
                  <p>
                    To build a trusted global ecosystem where law, 
                    finance and intelligence work together to make 
                    recovery and risk decisions more accessible.
                  </p>
                </div>
              </div>

              <div className={styles.drivePanelBackground}>V</div>
            </article>
          </div>
        </div>
      </section>

      {/* MESSAGE FROM FOUNDER */}
      <section
        id="founder-message"
        className={styles.founderSection}
      >
        <div className={styles.founderContainer}>
          <div className={styles.founderLabel}>
            <span />
            <p>A MESSAGE FROM OUR FOUNDER</p>
          </div>

          <div className={styles.founderContent}>
            <div className={styles.founderImageColumn}>
              <div className={styles.founderImageFrame}>
                <Image
                  src="/images/founder-jitendra-mali.png"
                  alt="Mr. Jitendra Mali, Founder and CEO of Law Bridge Capital"
                  fill
                  sizes="(max-width: 900px) 100vw, 42vw"
                  className={styles.founderImage}
                />
              </div>

              <div className={styles.founderIdentity}>
                <span>FOUNDER &amp; CEO</span>
                <h3>Mr. Jitendra Mali</h3>
              </div>
            </div>

            <div className={styles.founderMessage}>
              <blockquote>
                At the intersection of law, finance, and ethics is where
                <span>true progress begins.</span>
              </blockquote>

              <div className={styles.founderMessageLine} />

              <div className={styles.founderCopy}>
                <p>
                  Our mission has always been clear: to make justice accessible
                  and redefine how financial and legal frameworks can work
                  together to create a fair, transparent and sustainable global
                  future.
                </p>

                <p>
                  In today&apos;s interconnected world, organizations and
                  individuals face increasingly complex legal and financial
                  challenges. Our role is to simplify that complexity, bridge
                  gaps, fund possibilities and empower every client with
                  confidence and clarity.
                </p>

                <p>
                  We take pride in our international reach, our commitment to
                  compliance and our collaborative approach that blends
                  strategic thinking with deep integrity.
                </p>

                <p className={styles.founderPrinciple}>
                  As we continue to expand across jurisdictions, we remain
                  guided by one core principle:
                </p>

                <div className={styles.founderClosingStatement}>
                  Doing what is right,
                  <br />
                  <span>not just what is easy.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.finalCta}>
        <div className={styles.finalCtaBackground}>
          <div className={styles.finalCtaGrid} />
          <div className={styles.finalCtaGlow} />
        </div>

        <div className={styles.finalCtaContainer}>
          <div className={styles.finalCtaLabel}>
            <span />
            <p>THE NEXT STEP</p>
          </div>

          <div className={styles.finalCtaContent}>
            <h2>
              Let&apos;s build
              <br />
              <span>what comes next.</span>
            </h2>

            <div className={styles.finalCtaBottom}>
              <p>
                Start a conversation with Law Bridge Capital and explore how
                strategic thinking, capital and global perspective can create
                meaningful possibilities.
              </p>

              <a
                href="/request-evaluation"
                className={styles.finalCtaButton}
              >
                <span>START A CONVERSATION</span>
                <span className={styles.finalCtaArrow}>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
