"use client";

import CallToAction from "@/components/CallToAction";
import Team from "@/components/Team";
import BlogTeaser from "@/components/BlogTeaser";
import { motion } from "framer-motion";
import styles from "./Leadership.module.css";

const LEADERSHIP_MEMBERS = [
  {
    name: "Placeholder Director A",
    title: "Director of Operations",
    image: "/images/team/elena.jpg",
  },
  {
    name: "Placeholder Director B",
    title: "Director of Engineering",
    image: "/images/team/marcus.jpg",
  },
  {
    name: "Placeholder Director C",
    title: "Director of Sustainability",
    image: "/images/team/sarah.jpg",
  },
];

export default function LeadershipPage() {
  return (
    <main className={styles.main}>
      {/* 1. HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <div className={styles.breadcrumb}>Home &gt; Company &gt; Leadership</div>
          <h1 className={styles.heroTitle}>Leadership</h1>
        </div>
      </section>

      {/* 2. TEAM GRID (Reused) */}
      <Team 
        heading="Our Leadership Team" 
        eyebrow="Leadership" 
        members={LEADERSHIP_MEMBERS} 
      />

      {/* 3. INTRO STATEMENT & STATS */}
      <section className={styles.introSection}>
        <div className={styles.container}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={styles.introContent}
          >
            <h2 className={styles.introHeading}>Guiding the Transition to Sustainable Solar Energy</h2>
            <p className={styles.introText}>
              Our leadership team brings together decades of combined expertise in renewable energy, global supply chain management, and advanced engineering. We are united by a single commitment: helping our clients achieve energy independence through superior solar technology.
            </p>
          </motion.div>

          <div className={styles.statRow}>
            <div className={styles.statCol}>
              <span className={styles.statNum}>20+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statCol}>
              <span className={styles.statNum}>10K+</span>
              <span className={styles.statLabel}>Projects Done</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statCol}>
              <span className={styles.statNum}>100%</span>
              <span className={styles.statLabel}>Green Energy</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STRATEGIC EXPERTISE */}
      <section className={styles.expertiseSection}>
        <div className={styles.container}>
          <div className={styles.expertiseHeader}>
            <span className={styles.expertiseEyebrow}>Empowering the World&apos;s Green Future</span>
            <h2 className={styles.expertiseHeading}>Driving Innovation in Sustainable Solar Energy Solutions</h2>
            <p className={styles.expertiseIntro}>
              Our strategic direction focuses on maximizing efficiency, durability, and return on investment for every solar project.
            </p>
          </div>
          
          <div className={styles.expertiseGrid}>
            <div className={styles.expertiseCard}>
              <h3 className={styles.expertiseCardTitle}>Next-Gen Solar Tech</h3>
              <p className={styles.expertiseCardText}>
                We prioritize high-efficiency module architectures like TOPCon and advanced smart-grid integrations to ensure maximum energy yield.
              </p>
            </div>
            <div className={styles.expertiseCard}>
              <h3 className={styles.expertiseCardTitle}>Precision Engineering</h3>
              <p className={styles.expertiseCardText}>
                Our structural and electrical oversight guarantees long-term durability, minimizing degradation and maintaining performance in extreme weather.
              </p>
            </div>
            <div className={styles.expertiseCard}>
              <h3 className={styles.expertiseCardTitle}>Green ROI Focus</h3>
              <p className={styles.expertiseCardText}>
                We employ a sustainability-first approach, helping clients lower operational costs while rapidly accelerating their timeline to carbon neutrality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BLOG TEASER (Reused) */}
      <BlogTeaser />

      {/* 6. CTA BAND (Reused) */}
      <CallToAction 
        heading="Partner with our leadership team today." 
        buttonText="Get in Touch" 
        href="/contact" 
        buttonStyle="btn-primary" 
      />
    </main>
  );
}
