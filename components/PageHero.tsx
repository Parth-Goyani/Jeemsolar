import React from "react";
import styles from "./PageHero.module.css";

export interface PageHeroProps {
  breadcrumb: string;
  badgeIcon?: React.ReactNode;
  badgeText: string;
  headline: string;
  paragraph: string;
}

export default function PageHero({
  breadcrumb,
  badgeIcon,
  badgeText,
  headline,
  paragraph
}: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroOverlay}></div>
      <div className={styles.heroContent}>
        <div className={styles.breadcrumb}>{breadcrumb}</div>
        <div className={styles.statBadge}>
          {badgeIcon && <span className={styles.badgeIconWrapper}>{badgeIcon}</span>}
          {badgeText}
        </div>
        <h1 className={styles.heroTitle}>{headline}</h1>
        <p className={styles.heroIntro}>{paragraph}</p>
      </div>
    </section>
  );
}
