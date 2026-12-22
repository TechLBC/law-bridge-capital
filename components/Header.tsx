
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Header.module.css";

const navigation = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "About",
    href: "/about",
    // dropdown: [
    //   { name: "Who We Are", href: "/about#who-we-are", number: "01" },
    //   { name: "Our Vision", href: "/about#our-vision", number: "02" },
    //   { name: "Core Values", href: "/about#core-values", number: "03" },
    //   { name: "The Opportunity", href: "/about#opportunity", number: "04" },
    //   { name: "What Drives Us", href: "/about#what-drives-us", number: "05" },
    //   { name: "A Message From Our Founder", href: "/about#founder-message", number: "06" },
    // ],
  },
  {
    name: "Services",
    href: "/services",
    dropdown: [
      { name: "Legal Process Funding", href: "/services/legal-process-funding", number: "01" },
      { name: "Insurance Claim Funding", href: "/services/insurance-claim-funding", number: "02" },      
      { name: "B.R.I.D.G.E Service", href: "/services/business-protection-system", number: "03" },
      { name: "Our Reports", href: "/reports", number: "04" },
    ],
  },
  // {
  //   name: "Reports",
  //   href: "/reports",
  //   dropdown: [
  //     { name: "Underwriting and Due Diligence", href: "/reports", number: "01" },
  //     { name: "Respondent Intelligence Report", href: "/reports", number: "02" },
  //     { name: "Asset & Enforcement Intelligence Report", href: "/reports", number: "03" },
  //     { name: "Credit Intelligence Report", href: "/reports", number: "04" },
  //     { name: "Business Intelligence & Risk Assessment Report", href: "/reports", number: "05" },
  //     { name: "Individual Profile Report", href: "/reports", number: "06" },
  //   ],
  // },
  {
    name: "Global Presence",
    href: "/global-presence",
  },
  {
    name: "For Advocates",
    href: "/for-advocates",
  },
  {
    name: "Partner With Us",
    href: "/partner-with-us",
  },
];

export default function Header() {
  const [heroVisible, setHeroVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateHeaderState = () => {
      const hero = document.getElementById("home-hero");

      if (!hero) {
        setHeroVisible(false);
        return;
      }

      const heroBottom = hero.offsetTop + hero.offsetHeight;

      setHeroVisible(window.scrollY < heroBottom - 80);
    };

    updateHeaderState();

    window.addEventListener("scroll", updateHeaderState, {
      passive: true,
    });

    window.addEventListener("resize", updateHeaderState);

    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("resize", updateHeaderState);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const navigationTextClass = heroVisible
    ? styles.navigationOverHero
    : styles.navigationSolid;

  return (
    <header
      className={`${styles.siteHeader} ${
        heroVisible ? styles.headerOverHero : styles.headerSolid
      }`}
    >
      <div className={styles.headerContainer}>
        {/* LOGO */}

        <Link
          href="/"
          className={styles.logoLink}
          onClick={closeMenu}
          aria-label="Law Bridge Capital Home"
        >
          <span className={styles.logoWrapper}>
            <Image
              src="/images/LBC-LOGO.png"
              alt="Law Bridge Capital"
              width={300}
              height={75}
              priority
              className={styles.headerLogo}
            />
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <nav
          className={styles.desktopNavigation}
          aria-label="Main navigation"
        >
          {navigation.map((item) =>
            item.dropdown ? (
              <div
                key={item.name}
                className={styles.dropdownWrapper}
              >
                <Link
                  href={item.href}
                  className={`${styles.dropdownTrigger} ${navigationTextClass}`}
                >
                  {item.name}
                </Link>

                <div className={styles.dropdownMenu}>
                  {item.dropdown.map((dropdownItem) => (
                    <Link
                      key={dropdownItem.name}
                      href={dropdownItem.href}
                      className={styles.dropdownItem}
                    >
                      <span className={styles.dropdownNumber}>
                        {dropdownItem.number}
                      </span>

                      <span className={styles.dropdownName}>
                        {dropdownItem.name}
                      </span>

                      <span
                        className={styles.dropdownArrow}
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className={`${styles.navigationLink} ${navigationTextClass}`}
              >
                {item.name}
              </Link>
            )
          )}
        </nav>

        {/* DESKTOP CTA */}

        <Link
          href="/request-evaluation"
          className={styles.headerCta}
        >
          <span>Request Evaluation</span>
          <span aria-hidden="true">↗</span>
        </Link>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span
            className={`${styles.line} ${styles.lineOne} ${
              menuOpen ? styles.open : ""
            }`}
          />

          <span
            className={`${styles.line} ${styles.lineTwo} ${
              menuOpen ? styles.open : ""
            }`}
          />
        </button>
      </div>

      {/* MOBILE NAVIGATION */}

      <nav
        id="mobile-navigation"
        className={`${styles.mobileNavigation} ${
          menuOpen ? styles.mobileNavigationOpen : ""
        }`}
        aria-label="Mobile navigation"
      >
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={closeMenu}
          >
            {item.name}
          </Link>
        ))}

        <Link
          href="/request-evaluation"
          className={styles.mobileCta}
          onClick={closeMenu}
        >
          Request Evaluation ↗
        </Link>
      </nav>
    </header>
  );
}
