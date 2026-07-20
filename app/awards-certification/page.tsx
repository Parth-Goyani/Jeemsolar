"use client";

import CallToAction from "@/components/CallToAction";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import styles from "./Awards.module.css";

const CERTIFICATIONS = [
  // UPDATE BEFORE LAUNCH: Swap for your real certifications. Do not claim certifications not actually held.
  {
    title: "ISO 9001:2015",
    description: "Certified Mfg. Process",
    icon: <ShieldCheck className={styles.certIcon} />
  },
  {
    title: "ISO 14001",
    description: "Environmental Mgt. System",
    icon: <ShieldCheck className={styles.certIcon} />
  },
  {
    title: "IEC 61215",
    description: "Design Qualification",
    icon: <ShieldCheck className={styles.certIcon} />
  },
  {
    title: "IEC 61730",
    description: "Safety Qualification",
    icon: <ShieldCheck className={styles.certIcon} />
  },
  {
    title: "BIS Registered",
    description: "Bureau of Indian Standards",
    icon: <ShieldCheck className={styles.certIcon} />
  },
  {
    title: "ALMM Listed",
    description: "Approved List of Models",
    icon: <ShieldCheck className={styles.certIcon} />
  }
];

const AWARDS = [
  // UPDATE BEFORE LAUNCH: Replace with real award details
  {
    category: "Industry Recognition",
    title: "Top Tier Solar Manufacturer 2025",
    description: "Recognized for exceptional module efficiency and reliability by the Global Renewable Energy Council. This award highlights our commitment to pushing the boundaries of photovoltaic innovation.",
    image: "/project_commercial.png"
  },
  {
    category: "Sustainability",
    title: "Green Manufacturing Excellence",
    description: "Awarded for achieving 100% renewable energy usage across our primary manufacturing facilities and significantly reducing water consumption during the cell fabrication process.",
    image: "/project_residential.png"
  }
];

export default function AwardsCertificationPage() {
  return (
    <main className={styles.main}>
      {/* 1. HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <div className={styles.breadcrumb}>Home &gt; Company &gt; Awards & Certification</div>
          <span className={styles.eyebrow}>Proven Quality</span>
          <h1 className={styles.heroTitle}>Certified Excellence</h1>
          <p className={styles.heroIntro}>
            At Jeem Energy Solar, quality is certified, not just promised. Our state-of-the-art modules undergo rigorous testing and are backed by leading international standards to guarantee decades of reliable power generation.
          </p>
        </div>
      </section>

      {/* 2. QUALITY CERTIFICATIONS GRID */}
      <section className={styles.certSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionHeading}>Quality Certifications</h2>
          </div>
          <div className={styles.certGrid}>
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div 
                key={idx} 
                className={styles.certCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                <div className={styles.iconWrapper}>
                  {cert.icon}
                </div>
                <h3 className={styles.certTitle}>{cert.title}</h3>
                <p className={styles.certDesc}>{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. AWARDS & RECOGNITION */}
      <section className={styles.awardsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionHeading}>Awards & Recognition</h2>
            <p className={styles.sectionIntro}>Celebrating our milestones and continuous pursuit of excellence.</p>
          </div>
          
          <div className={styles.awardsList}>
            {AWARDS.map((award, idx) => {
              const isReversed = idx % 2 !== 0;
              return (
                <div key={idx} className={`${styles.awardRow} ${isReversed ? styles.reversed : ""}`}>
                  <div className={styles.awardImageCol}>
                    <div className={styles.awardImageWrapper}>
                      <Image src={award.image} alt={award.title} fill className={styles.awardImage} />
                    </div>
                  </div>
                  <div className={styles.awardContentCol}>
                    <span className={styles.awardCategory}>{award.category}</span>
                    <h3 className={styles.awardTitle}>{award.title}</h3>
                    <p className={styles.awardDesc}>{award.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CTA BAND */}
      <CallToAction 
        heading="Ready to build with certified quality?" 
        buttonText="Get a Quote" 
        href="/contact" 
        buttonStyle="btn-primary" 
      />
    </main>
  );
}
