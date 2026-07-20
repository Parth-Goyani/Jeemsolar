"use client";

import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <video
        className={styles.heroVideo}
        src="/videos/hero.mp4"
        poster="/images/hero/poster.jpg"
        autoPlay
        muted
        loop
        playsInline
      />
    </section>
  );
}
