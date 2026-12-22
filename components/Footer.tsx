import Link from "next/link";
import styles from "./Footer.module.css";
import Image from "next/image";

const services = [
  {
    name: "Legal Process Funding",
    href: "/services/legal-process-funding",
  },
  {
    name: "Insurance Claim Funding",
    href: "/services/insurance-claim-funding",
  },
  {
    name: "B.R.I.D.G.E.™ Services",
    href: "/services",
  },
  {
    name: "Our Intelligence Research Reports",
    href: "/reports",
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        {/* TOP SECTION */}
        <div className={styles.top}>

          {/* BRAND */}
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
                <Image
                    src="/images/law-bridge-capital-logo.png"
                    alt="Law Bridge Capital"
                    width={240}
                    height={90}
                    className={styles.logoImage}
                />
                </Link>

            <p>
              Strategic capital, intelligent decisions
              and structured solutions for complex
              opportunities.
            </p>
          </div>

          {/* SERVICES */}
          <div className={styles.column}>
            <p className={styles.columnTitle}>
              SERVICES
            </p>

            {services.map((service) => (
              <Link
                key={service.name}
                href={service.href}
              >
                {service.name}
              </Link>
            ))}
          </div>

          {/* COMPANY */}
          <div className={styles.column}>
            <p className={styles.columnTitle}>
              COMPANY
            </p>

            <Link href="/">
              Home
            </Link>

            <Link href="/about">
              About
            </Link>

            <Link href="/services">
              Services
            </Link>

            <Link href="/insights">
              Insights
            </Link>
          </div>

          {/* CONTACT */}
          <div className={styles.column}>
            <p className={styles.columnTitle}>
              CONNECT
            </p>

            <Link href="tel:+919324856472">
              
              +91 93248-56472

            </Link>

            <Link href="">
              
              Mon - Sat: 10:00 AM - 6:30 PM IST

            </Link>

            <Link href="https://maps.app.goo.gl/Cso91jrLFhDKryDs6" target="_blank" rel="noopener noreferrer">
              
              304, Ghanshyam Enclave Premises Co-Op. Society Ltd. Near Laljipada Police Chowky, New Link Road, Kandivali West, Mumbai – 400067

            </Link>

            <a href="mailto:info@lawbridgecapital.com">
              info@lawbridgecapital.com
            </a>
          </div>

        </div>


        {/* BOTTOM SECTION */}
        <div className={styles.bottom}>

          <p>
            © {new Date().getFullYear()} Law Bridge Capital Solutions Pvt Ltd.
            All rights reserved.
          </p>

          <div className={styles.legal}>
            <Link href="/privacy-policy">
              Privacy Policy
            </Link>

            <Link href="/terms-of-use">
              Terms Of Use
            </Link>

            <Link href="/refund-policy">
              Refund Policy
            </Link>

            <Link href="/faqs">
              FAQs
            </Link>


          </div>

        </div>

      </div>
    </footer>
  );
}