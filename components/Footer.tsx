"use client";

import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footRow}>
          <Link href="/" className={styles.logoContainer}>
            <span className={styles.logoText}>Jeem Energy Solar</span>
          </Link>
          
          <div className={styles.footLinks}>
            <Link href="/about">About Us</Link>
            <Link href="/network">Our Network</Link>
            <Link href="/manufacturing">Manufacturing</Link>
            <Link href="/career">Careers</Link>
            <Link href="/contact">Contact</Link>
          </div>
          
          <div className={styles.copyright}>
            &copy; {new Date().getFullYear()} JEEM ENERGY SOLAR. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
}
