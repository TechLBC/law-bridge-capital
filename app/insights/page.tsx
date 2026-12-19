"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import styles from "./page.module.css";

const categories = [
  "All Insights",
  "Corporate & Commercial",
  "Real Estate & Property",
  "Dispute Resolution",
  "Banking & Recovery",
] as const;

type Category = (typeof categories)[number];

type Article = {
  slug: string;
  category: Exclude<Category, "All Insights">;
  title: string;
  excerpt: string;
  readTime: string;
  featured?: boolean;
};

const articles: Article[] = [
  {
    slug: "commercial-contracts",
    category: "Corporate & Commercial",
    title: "Commercial Contracts: Key Considerations Before Signing",
    excerpt:
      "A practical overview of scope, payment terms, liability, termination and dispute-resolution provisions in commercial agreements.",
    readTime: "6 min read",
    featured: true,
  },
  {
    slug: "property-due-diligence",
    category: "Real Estate & Property",
    title: "Property Due Diligence: Documents to Examine Before a Transaction",
    excerpt:
      "Understand the role of title records, approvals, encumbrance checks and transaction documentation in property due diligence.",
    readTime: "7 min read",
  },
  {
    slug: "commercial-disputes",
    category: "Dispute Resolution",
    title: "Commercial Disputes: Understanding Your Resolution Options",
    excerpt:
      "An introduction to negotiation, mediation, arbitration and litigation, and the considerations that may inform each route.",
    readTime: "5 min read",
  },
  {
    slug: "outstanding-invoices",
    category: "Banking & Recovery",
    title: "Outstanding Business Invoices: Records That Matter",
    excerpt:
      "Explore the importance of invoices, purchase orders, delivery records, account statements and written payment communications.",
    readTime: "5 min read",
  },
  {
    slug: "corporate-compliance",
    category: "Corporate & Commercial",
    title: "Corporate Compliance: Building a Reliable Documentation Process",
    excerpt:
      "How organised records, defined responsibilities and regular reviews can support a more consistent compliance process.",
    readTime: "6 min read",
  },
  {
    slug: "arbitration-clauses",
    category: "Dispute Resolution",
    title: "Arbitration Clauses: Issues to Consider When Drafting",
    excerpt:
      "A look at the seat, venue, scope, appointment mechanism and procedural clarity in arbitration clauses.",
    readTime: "6 min read",
  },
];

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] =
    useState<Category>("All Insights");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredArticle = articles[0];

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All Insights" ||
        article.category === activeCategory;

      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className={styles.page}>
      {/* HERO — styled in the BridgeScore visual language */}
      <section className={styles.hero} aria-labelledby="insights-title">
        <div className={styles.heroContent}>
          <p className={styles.heroLabel}>
            LAW BRIDGE LEGAL / KNOWLEDGE
          </p>

          <h1 id="insights-title">
            Insights &
            <br />
            <span>Perspectives.</span>
          </h1>

          <div className={styles.heroBottom}>
            <p className={styles.heroIntro}>
              Thoughtful perspectives on law, business, property and dispute
              resolution — created to make complex legal subjects easier to
              understand.
            </p>

            <Link href="#latest-insights" className={styles.heroExplore}>
              EXPLORE INSIGHTS
              <span className={styles.heroLine} aria-hidden="true" />
              <span className={styles.heroArrow} aria-hidden="true">
                ↓
              </span>
            </Link>
          </div>
        </div>

        <span className={styles.heroNumber} aria-hidden="true">
          01
        </span>
      </section>

      {/* FEATURED ARTICLE */}
      <section className={styles.featuredSection}>
        <div className={styles.sectionTop}>
          <p className={styles.sectionLabel}>
            01 / EDITOR&apos;S SELECTION
          </p>
          <span className={styles.sectionRule} aria-hidden="true" />
        </div>

        <div className={styles.sectionHeading}>
          <h2>
            In focus<span>.</span>
          </h2>
          <span className={styles.sectionIndex}>FEATURED INSIGHT</span>
        </div>


        <article className={styles.featuredCard}>
        <Link
            href={`/insights/${featuredArticle.slug}`}
            className={styles.featuredImage}
            aria-label={`Read ${featuredArticle.title}`}
        >
            <span className={styles.featuredImageOverlay} />

            <div className={styles.featuredImageTop}>
            <span>LAW BRIDGE LEGAL</span>
            <span>INSIGHT NO. 001</span>
            </div>

            <div className={styles.featuredImageBottom}>
            <span className={styles.featuredImageTag}>
                CORPORATE
                <br />
                & COMMERCIAL
            </span>
            <span className={styles.featuredImageArrow} aria-hidden="true">
                ↗
            </span>
            </div>
        </Link>

        <div className={styles.featuredContent}>
            <div className={styles.featuredContentTop}>
            <p className={styles.articleCategory}>
                {featuredArticle.category}
            </p>
            <span className={styles.featuredIssue}>FEATURED INSIGHT / 01</span>
            </div>

            <h3>{featuredArticle.title}</h3>

            <p className={styles.articleExcerpt}>
            {featuredArticle.excerpt}
            </p>

            <div className={styles.featuredMeta}>
            <span>{featuredArticle.readTime}</span>
            <span className={styles.metaDivider} />
            <span>Legal perspectives</span>
            </div>

            <div className={styles.featuredBottom}>
            <span className={styles.featuredNote}>
                CLARITY FOR BETTER DECISIONS
            </span>

            <Link
                href={`/insights/${featuredArticle.slug}`}
                className={styles.readLink}
            >
                READ THE INSIGHT
                <span aria-hidden="true">↗</span>
            </Link>
            </div>
        </div>
        </article>

      </section>

      {/* SEARCH, FILTERS AND ARTICLE GRID */}
      <section
        className={styles.articlesSection}
        id="latest-insights"
      >
        <div className={styles.sectionTop}>
          <p className={styles.sectionLabel}>
            02 / THE KNOWLEDGE HUB
          </p>
          <span className={styles.sectionRule} aria-hidden="true" />
        </div>

        <div className={styles.sectionHeading}>
          <h2>
            Explore our <span>insights.</span>
          </h2>

          <span className={styles.sectionIndex}>
            {filteredArticles.length.toString().padStart(2, "0")} ARTICLES
          </span>
        </div>

        <div className={styles.controls}>
          <label className={styles.searchBox}>
            <span aria-hidden="true">⌕</span>

            <input
              type="search"
              placeholder="Search topics, articles..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label="Search insights"
            />
          </label>

          <div
            className={styles.filters}
            aria-label="Filter by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category
                    ? `${styles.filterButton} ${styles.filterActive}`
                    : styles.filterButton
                }
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredArticles.length > 0 ? (
          <div className={styles.articleGrid}>
            {filteredArticles.map((article, index) => (
              <article
                className={styles.articleCard}
                key={article.slug}
              >
                <div className={styles.cardTop}>
                  <span className={styles.cardNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={styles.cardArrow}
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>

                <p className={styles.articleCategory}>
                  {article.category}
                </p>

                <h3>{article.title}</h3>

                <p className={styles.articleExcerpt}>
                  {article.excerpt}
                </p>

                <div className={styles.cardFooter}>
                  <span>{article.readTime}</span>

                  <Link
                    href={`/insights/${article.slug}`}
                    aria-label={`Read ${article.title}`}
                  >
                    Read insight <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p className={styles.sectionLabel}>NO RESULTS</p>

            <h3>No matching insights</h3>

            <p>
              Try a different search term or select another category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All Insights");
              }}
            >
              Clear filters <span aria-hidden="true">↗</span>
            </button>
          </div>
        )}
      </section>

      {/* LEGAL DISCLAIMER */}
      <section className={styles.disclaimer}>
        <span className={styles.disclaimerMark} aria-hidden="true">
          i
        </span>

        <div>
          <p className={styles.disclaimerLabel}>
            IMPORTANT INFORMATION
          </p>

          <p>
            The material presented in this section is intended for general
            informational purposes and should not be treated as legal advice.
            Applicable law and individual circumstances may vary.
          </p>
        </div>
      </section>
    </main>
  );
}