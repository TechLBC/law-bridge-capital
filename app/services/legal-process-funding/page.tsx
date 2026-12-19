import Image from "next/image";


export default function LegalProcessFundingPage() {
  return (
    <main className="service-detail-page">


      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="service-detail-hero">

        <div className="service-detail-hero-bg" />


        <div className="service-detail-hero-content">

          <p className="service-detail-label">
            SERVICES / 01
          </p>


          <p className="service-detail-eyebrow">
            LAW BRIDGE CAPITAL
          </p>


          <h1>
            Legal Process
            <br />
            <span>Funding.</span>
          </h1>


          <p className="service-detail-intro">
            Strategic financial support designed to help businesses
            and individuals navigate legal processes with greater
            financial flexibility and confidence.
          </p>


          <div className="service-detail-hero-bottom">

            <span>
              EXPLORE THE SERVICE
            </span>

            <span className="service-detail-line" />

            <span className="service-detail-arrow">
              ↓
            </span>

          </div>

        </div>


        <div className="service-detail-number">
          01
        </div>

      </section>



      {/* =====================================================
          FUNDING PROCESS
      ===================================================== */}

      <section className="funding-process">

        <div className="funding-process-container">


          {/* HEADER */}

          <div className="funding-process-header">

            <p className="section-label">
              OUR FUNDING PROCESS
            </p>


            <div className="funding-process-heading">

              <h2>
                How legal process
                <br />
                funding <span>works.</span>
              </h2>


              <p>
                From the initial assessment of an opportunity to
                the structuring and ongoing management of funding,
                our process is designed to provide a clear and
                considered path forward.
              </p>

            </div>


            <div className="funding-process-introduction">

              <span className="funding-process-introduction-line" />


              <p>
                A structured four-stage journey
                <span>
                  {" "}from opportunity to ongoing support.
                </span>
              </p>

            </div>

          </div>



          {/* =================================================
              PROCESS TRACK
          ================================================= */}

          <div className="funding-process-track">


            <div className="funding-process-main-line" />



            {/* STEP 01 */}

            <article className="funding-flow-step">

              <div className="funding-flow-marker">

                <span className="funding-flow-number">
                  01
                </span>

                <span className="funding-flow-dot" />

              </div>


              <div className="funding-flow-card">


                <div className="funding-flow-image">

                  <Image
                    src="/images/preliminary-assessment.jpg"
                    alt="Preliminary assessment"
                    fill
                    sizes="(max-width: 900px) 100vw, 25vw"
                    priority
                  />

                </div>


                <div className="funding-flow-overlay" />


                <div className="funding-flow-content">

                  <p className="funding-flow-label">
                    STEP ONE
                  </p>


                  <h3>
                    Preliminary
                    <br />
                    <span>
                      Assessment.
                    </span>
                  </h3>


                  <div className="funding-flow-default-copy">

                    <p>
                      Understanding the opportunity and the
                      broader funding requirements.
                    </p>

                  </div>

                </div>


                <div className="funding-flow-details">

                  <span className="funding-flow-details-number">
                    01
                  </span>


                  <div className="funding-flow-details-content">

                    <p className="funding-flow-details-label">
                      PRELIMINARY ASSESSMENT
                    </p>


                    <h4>
                      Understanding
                      <br />
                      the opportunity.
                    </h4>


                    <p className="funding-flow-details-description">
                      Every engagement begins with gaining a clear understanding
                      of the opportunity and the circumstances surrounding it.
                      We review the nature of the matter, the funding requirement
                      and the broader objectives that need to be considered.
                    </p>


                    <p className="funding-flow-details-description">
                      This initial assessment helps establish the relevant
                      direction for the engagement and provides the foundation
                      for determining the most appropriate next steps.
                    </p>

                  </div>

                </div>

              </div>

            </article>



            {/* STEP 02 */}

            <article className="funding-flow-step">

              <div className="funding-flow-marker">

                <span className="funding-flow-number">
                  02
                </span>

                <span className="funding-flow-dot" />

              </div>


              <div className="funding-flow-card">


                <div className="funding-flow-image">

                  <Image
                    src="/images/due-diligence.jpg"
                    alt="Due diligence"
                    fill
                    sizes="(max-width: 900px) 100vw, 25vw"
                  />

                </div>


                <div className="funding-flow-overlay" />


                <div className="funding-flow-content">

                  <p className="funding-flow-label">
                    STEP TWO
                  </p>


                  <h3>
                    Due
                    <br />
                    <span>
                      Diligence.
                    </span>
                  </h3>


                  <div className="funding-flow-default-copy">

                    <p>
                      A more detailed review of the relevant
                      information and funding considerations.
                    </p>

                  </div>

                </div>


                <div className="funding-flow-details">

                  <span className="funding-flow-details-number">
                    02
                  </span>


                  <div className="funding-flow-details-content">

                    <p className="funding-flow-details-label">
                      DUE DILIGENCE
                    </p>


                    <h4>
                      A closer
                      <br />
                      examination.
                    </h4>


                    <p className="funding-flow-details-description">
                      Once the initial opportunity has been assessed, the
                      relevant information is examined in greater detail.
                      This stage focuses on understanding the important legal,
                      commercial and financial considerations connected with
                      the proposed funding arrangement.
                    </p>


                    <p className="funding-flow-details-description">
                      The review helps identify key factors requiring further
                      attention, clarify available information and ensure that
                      the matter is approached with a well-informed and
                      structured perspective.
                    </p>

                  </div>

                </div>

              </div>

            </article>



            {/* STEP 03 */}

            <article className="funding-flow-step">

              <div className="funding-flow-marker">

                <span className="funding-flow-number">
                  03
                </span>

                <span className="funding-flow-dot" />

              </div>


              <div className="funding-flow-card">


                <div className="funding-flow-image">

                  <Image
                    src="/images/legal-funding.jpg"
                    alt="Funding structure"
                    fill
                    sizes="(max-width: 900px) 100vw, 25vw"
                  />

                </div>


                <div className="funding-flow-overlay" />


                <div className="funding-flow-content">

                  <p className="funding-flow-label">
                    STEP THREE
                  </p>


                  <h3>
                    Funding
                    <br />
                    <span>
                      Structure.
                    </span>
                  </h3>


                  <div className="funding-flow-default-copy">

                    <p>
                      Developing an appropriate structure for
                      the requirements of the engagement.
                    </p>

                  </div>

                </div>


                <div className="funding-flow-details">

                  <span className="funding-flow-details-number">
                    03
                  </span>


                  <div className="funding-flow-details-content">

                    <p className="funding-flow-details-label">
                      FUNDING STRUCTURE
                    </p>


                    <h4>
                      Structuring the
                      <br />
                      right approach.
                    </h4>


                    <p className="funding-flow-details-description">
                      Following the assessment and review stages, attention turns
                      towards developing an approach that reflects the particular
                      requirements, objectives and circumstances of the
                      engagement.
                    </p>


                    <p className="funding-flow-details-description">
                      The proposed structure is considered carefully to provide
                      clarity around the funding approach and ensure that the
                      commercial considerations are appropriately addressed
                      before moving forward.
                    </p>

                  </div>

                </div>

              </div>

            </article>



            {/* STEP 04 */}

            <article className="funding-flow-step">

              <div className="funding-flow-marker">

                <span className="funding-flow-number">
                  04
                </span>

                <span className="funding-flow-dot" />

              </div>


              <div className="funding-flow-card">


                <div className="funding-flow-image">

                  <Image
                    src="/images/ongoing-support.jpg"
                    alt="Ongoing support"
                    fill
                    sizes="(max-width: 900px) 100vw, 25vw"
                  />

                </div>


                <div className="funding-flow-overlay" />


                <div className="funding-flow-content">

                  <p className="funding-flow-label">
                    STEP FOUR
                  </p>


                  <h3>
                    Ongoing
                    <br />
                    <span>
                      Support.
                    </span>
                  </h3>


                  <div className="funding-flow-default-copy">

                    <p>
                      Continuing support throughout the relevant
                      stages of the funding relationship.
                    </p>

                  </div>

                </div>


                <div className="funding-flow-details">

                  <span className="funding-flow-details-number">
                    04
                  </span>


                  <div className="funding-flow-details-content">

                    <p className="funding-flow-details-label">
                      ONGOING SUPPORT
                    </p>


                    <h4>
                      Support beyond
                      <br />
                      the transaction.
                    </h4>


                    <p className="funding-flow-details-description">
                      Our involvement can continue beyond the initial stages of
                      the funding process. As the relationship develops, further
                      legal, commercial or funding-related considerations may
                      arise that require continued attention and guidance.
                    </p>


                    <p className="funding-flow-details-description">
                      Ongoing support provides continuity throughout the
                      relationship and helps ensure that clients have access to
                      appropriate guidance as new requirements and opportunities
                      emerge.
                    </p>

                  </div>

                </div>

              </div>

            </article>


          </div>



          {/* PROCESS FOOTER */}

          <div className="funding-process-footer">

            <span>
              START
            </span>


            <div className="funding-process-footer-line" />


            <span>
              ONGOING SUPPORT
            </span>

          </div>


        </div>

      </section>



      {/* =====================================================
          SERVICE OVERVIEW
      ===================================================== */}

      <section className="service-overview">

        <div className="service-overview-container">


          <div className="service-overview-top">


            {/* LABEL */}

            <div className="service-overview-label">

              <span className="service-overview-number">
                01
              </span>


              <p className="section-label">
                THE OVERVIEW
              </p>

            </div>



            {/* HEADING */}

            <div className="service-overview-heading">

              <h2>
                Financial support
                <br />
                when the process
                <br />
                <span>
                  cannot wait.
                </span>
              </h2>

            </div>



            {/* COPY */}

            <div className="service-overview-copy">

              <p>
                Legal processes can often involve significant time,
                resources and financial pressure. Law Bridge Capital
                provides structured funding solutions designed to help
                clients manage these challenges more effectively.
              </p>


              <p>
                Our approach focuses on understanding the specific
                circumstances surrounding each case and identifying
                funding structures that support the broader legal and
                financial strategy.
              </p>

            </div>


          </div>



          {/* VISUAL */}

          <div className="service-overview-visual">
            <div className="case-relationship">

              {/* CLIENT SIDE */}

              <div className="relationship-node relationship-client">

                <div className="relationship-node-number">
                  01
                </div>

                <div className="relationship-node-content">
                  <span className="relationship-node-label">
                    CLIENT
                  </span>

                  <p>
                    The individual at the centre of the legal matter.
                  </p>
                </div>

              </div>


              {/* CLIENT CONNECTION */}

              <div className="relationship-path relationship-path-client">
                <span className="relationship-path-dot" />
              </div>


              {/* CENTRAL CASE */}

              <div className="relationship-case">

                <span className="relationship-case-small">
                  LEGAL
                </span>

                <span className="relationship-case-main">
                  CASE
                </span>

                <span className="relationship-case-small">
                  MATTER
                </span>

              </div>


              {/* LBC CONNECTION */}

              <div className="relationship-path relationship-path-lbc">
                <span className="relationship-path-dot" />
              </div>


              {/* LBC SIDE */}

              <div className="relationship-node relationship-lbc">

                <div className="relationship-node-content">
                  <span className="relationship-node-label">
                    LAW BRIDGE CAPITAL
                  </span>

                  <p>
                    Structured funding designed around the needs of the case.
                  </p>
                </div>

                <div className="relationship-node-number">
                  02
                </div>

              </div>


              {/* DECORATIVE BACKGROUND LINES */}

              <div className="relationship-structure">
                <span />
                <span />
              </div>

            </div>
          </div>



          {/* FOOTER */}

          <div className="service-overview-footer">

            <span>
              LEGAL MATTER
            </span>


            <div className="service-overview-footer-line">

              <span />

              <span />

              <span />

            </div>


            <span>
              FUNDING
            </span>

          </div>


        </div>

      </section>



      {/* =========================================================
                    BENEFITS
        ========================================================= */}

        <section className="service-benefits">

          <div className="service-benefits-background">
            <span />
            <span />
          </div>

          <div className="service-benefits-container">

            <div className="service-benefits-header">

              <div className="benefits-header-top">

                <p className="section-label">
                  THE ADVANTAGE
                </p>

                <div className="benefits-count">
                  04 BENEFITS
                </div>

              </div>

              <h2>
                Funding designed
                <br />
                around <span>your position.</span>
              </h2>

              <p className="service-benefits-intro">
                Every case is different. Our approach is designed to
                provide financial flexibility while allowing you to
                remain focused on the legal process ahead.
              </p>

            </div>


            <div className="benefits-grid">

              {[
                {
                  number: "01",
                  title: "No upfront financial pressure.",
                  description:
                    "Access funding designed to help manage the financial demands that can arise during lengthy legal proceedings."
                },

                {
                  number: "02",
                  title: "Focus on your case.",
                  description:
                    "Reduce immediate financial concerns and give yourself the space to concentrate on the legal process."
                },

                {
                  number: "03",
                  title: "Funding built around you.",
                  description:
                    "Every situation is different. Funding structures are considered according to the specific circumstances of your case."
                },

                {
                  number: "04",
                  title: "A more confident position.",
                  description:
                    "Greater financial flexibility can help clients navigate important legal decisions with more confidence."
                }
              ].map((benefit, index) => (
                <article
                  className={`benefit-card benefit-card-${index + 1}`}
                  key={benefit.number}
                  data-number={benefit.number}
                >

                  <div className="benefit-card-glow" />
                    

                  <div className="benefit-card-top">

                    <span className="benefit-number">
                      {benefit.number}
                    </span>

                  </div>


                  <div className="benefit-card-content">

                    <div className="benefit-line" />

                    <h3>
                      {benefit.title}
                    </h3>

                    <p>
                      {benefit.description}
                    </p>

                  </div>


                  <div className="benefit-card-footer">

                    <span>
                      LAW BRIDGE CAPITAL
                    </span>

                    <div className="benefit-footer-line" />

                  </div>

                </article>

              ))}

            </div>

          </div>

        </section>



      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="service-detail-cta">


        <p className="section-label">
          START A CONVERSATION
        </p>


        <h2>
          Let's explore the
          <br />
          <span>
            right path forward.
          </span>
        </h2>


        <p>
          Speak with Law Bridge Capital to understand how
          our legal process funding solutions may support
          your requirements.
        </p>


        <a
          href="/request-evaluation"
          className="service-detail-cta-button"
        >
          DISCUSS YOUR REQUIREMENTS

          <span>
            ↗
          </span>
        </a>


      </section>


    </main>
  );
}