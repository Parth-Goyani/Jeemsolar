"use client";

import Link from "next/link";
import styles from "./CallToAction.module.css";

interface CallToActionProps {
  heading?: string;
  description?: string;
  buttonText?: string;
  href?: string;
  buttonStyle?: "btn-primary" | "btn-outline";
  onClick?: () => void;
}

export default function CallToAction({
  heading = "Got a project in mind?",
  description,
  buttonText = "Let's Talk",
  href = "/contact",
  buttonStyle = "btn-primary",
  onClick
}: CallToActionProps) {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <div className={styles.leftSide}>
          <h2 className={styles.ctaHeading}>{heading}</h2>
          {description && <p className={styles.ctaDescription}>{description}</p>}
        </div>
        <div className={styles.rightSide}>
          {onClick ? (
            <button onClick={onClick} className={buttonStyle}>
              {buttonText}
            </button>
          ) : (
            <Link href={href} className={buttonStyle}>
              {buttonText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
