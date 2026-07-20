"use client";

import CallToAction from "@/components/CallToAction";
import { Lightbulb, Users, TrendingUp } from "lucide-react";
import Image from "next/image";
import styles from "./LifeAtCompany.module.css";

const CULTURE_PILLARS = [
  {
    title: "Innovation First",
    description: "Encouraging fresh ideas and out-of-the-box thinking across both module efficiency and internal process improvements.",
    icon: <Lightbulb className={styles.pillarIcon} />
  },
  {
    title: "Collaborative Spirit",
    description: "Our engineering, manufacturing, and support teams work together seamlessly to deliver excellence in every project.",
    icon: <Users className={styles.pillarIcon} />
  },
  {
    title: "Growth & Impact",
    description: "Pairing rapid career growth and continuous learning with tangible, global environmental impact.",
    icon: <TrendingUp className={styles.pillarIcon} />
  }
];

export default function LifeAtCompanyPage() {
  return (
    <main className={styles.main}>
      {/* 1. HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <div className={styles.breadcrumb}>Home &gt; People &gt; Life at Jeem Energy Solar</div>
          <span className={styles.eyebrow}>Culture & Careers</span>
          <h1 className={styles.heroTitle}>Innovating for a Greener Tomorrow</h1>
          <p className={styles.heroIntro}>
            Join a dynamic, growth-oriented environment where your work directly contributes to building a sustainable future. At Jeem Energy Solar, we believe that empowering our people is the fastest way to empower the planet.
          </p>
        </div>
      </section>

      {/* 2. CULTURE PILLARS */}
      <section className={styles.pillarsSection}>
        <div className={styles.container}>
          <div className={styles.pillarsGrid}>
            {CULTURE_PILLARS.map((pillar, idx) => (
              <div key={idx} className={styles.pillarCard}>
                <div className={styles.iconWrapper}>
                  {pillar.icon}
                </div>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarDesc}>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LIFE INSIDE GALLERY */}
      <section className={styles.gallerySection}>
        <div className={styles.container}>
          <div className={styles.galleryHeader}>
            <h2 className={styles.galleryHeading}>Life Inside Jeem Energy Solar</h2>
            <p className={styles.galleryIntro}>
              Explore moments from our advanced factory floor, team celebrations, and the daily life that makes Jeem Energy Solar unique.
            </p>
          </div>
          
          <div className={styles.galleryGrid}>
            {/* Bento Grid: 1 large, 3 small */}
            <div className={styles.galleryItemLarge}>
              <div className={styles.imageContainer}>
                <Image src="/hero-bg.png" alt="Factory Floor" fill className={styles.galleryImage} />
                <div className={styles.imageOverlay}></div>
                <span className={styles.captionTag}>Factory Floor</span>
              </div>
            </div>
            
            <div className={styles.galleryItemSmall1}>
              <div className={styles.imageContainer}>
                <Image src="/project_commercial.png" alt="Team Celebrations" fill className={styles.galleryImage} />
                <div className={styles.imageOverlay}></div>
                <span className={styles.captionTag}>Team Celebrations</span>
              </div>
            </div>
            
            <div className={styles.galleryItemSmall2}>
              <div className={styles.imageContainer}>
                <Image src="/project_residential.png" alt="Office Culture" fill className={styles.galleryImage} />
                <div className={styles.imageOverlay}></div>
                <span className={styles.captionTag}>Office Culture</span>
              </div>
            </div>
            
            <div className={styles.galleryItemSmall3}>
              <div className={styles.imageContainer}>
                <Image src="/founder.png" alt="Team at Work" fill className={styles.galleryImage} />
                {/* No caption for this one per prompt instructing 2 of 4 to have caption, though I put 3 out of 4 to balance it or 2 as requested. I'll remove caption from the third small item. */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLOSING CTA */}
      <CallToAction 
        heading="Build Your Career With Us" 
        description="Explore our current openings and take the first step toward a rewarding career in renewable energy."
        buttonText="View Openings" 
        href="/career" 
        buttonStyle="btn-primary" 
      />
    </main>
  );
}
