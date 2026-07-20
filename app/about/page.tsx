"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import CallToAction from "@/components/CallToAction";
import DarkTimeline from "@/components/DarkTimeline";
import BlogTeaser from "@/components/BlogTeaser";
import PageHero from "@/components/PageHero";
import { Shield } from "lucide-react";
import styles from "./About.module.css";

const ABOUT_TABS = [
  {
    id: "why",
    title: "Why Choose Us",
    content: "Jeem Energy Solar provides unmatched reliability, leveraging state-of-the-art materials and a rigorous testing protocol to guarantee maximum yield. We back our products with industry-leading warranties to ensure your investment is protected."
  },
  {
    id: "mission",
    title: "Our Mission",
    content: "Our mission is to accelerate the global transition to renewable energy by manufacturing the most efficient, durable, and cost-effective solar modules on the market, driving sustainable progress for communities worldwide."
  },
  {
    id: "goal",
    title: "Our Goal",
    content: "We aim to reach 10 GW of annual manufacturing capacity by 2030, reducing global carbon emissions while continuously pushing the boundaries of photovoltaic efficiency through research and innovation."
  }
];

const PROCESS_STEPS = [
  {
    phase: "01",
    title: "Material Sourcing",
    description: "We source only the highest-purity polysilicon and premium-grade materials from vetted global suppliers, ensuring the foundational components of our modules meet strict sustainability and performance metrics.",
    image: "/hero-bg.png"
  },
  {
    phase: "02",
    title: "Automated Assembly",
    description: "Our fully robotic assembly lines utilize next-generation TOPCon and Mono Bifacial cell technologies, precisely soldering and laminating components to eliminate human error and maximize energy yield.",
    image: "/project_commercial.png"
  },
  {
    phase: "03",
    title: "Quality Testing & Dispatch",
    description: "Every module undergoes rigorous EL (Electroluminescence) testing, flash testing, and mechanical load assessments before being securely packed and dispatched to your project site.",
    image: "/project_residential.png"
  }
];

const TESTIMONIALS = [
  {
    name: "John Doe",
    role: "Project Manager, GreenEnergy Corp",
    quote: "Jeem Energy Solar's modules have consistently outperformed our expectations. Their durability and yield in extreme weather conditions are unmatched.",
  },
  {
    name: "Jane Smith",
    role: "CEO, SunPower Installers",
    quote: "We've partnered with Jeem Energy Solar for over 5 years. Their logistics, product quality, and customer support make them the best manufacturer in the industry.",
  },
  {
    name: "Alex Johnson",
    role: "Lead Engineer, Solar Solutions",
    quote: "The efficiency gains from their new TOPCon panels allowed us to reduce our land footprint by 15% on our latest utility-scale project.",
  }
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <main className={styles.main}>
      {/* 1. HERO / BANNER */}
      <PageHero 
        breadcrumb="Home > About Us"
        badgeIcon={<Shield className="h-5 w-5" />}
        badgeText="TRUSTED SOLAR MANUFACTURER"
        headline="About Us"
        paragraph="Jeem Energy Solar is a globally recognized manufacturer of high-efficiency solar modules. With a focus on sustainable engineering and uncompromising quality, we are dedicated to powering the clean energy transition across residential, commercial, and utility-scale projects."
      />

      {/* 2. ABOUT COMPANY (TABBED) */}
      <section className={styles.aboutCompany}>
        <div className={styles.container}>
          <div className={styles.aboutHeader}>
            <h2 className={styles.aboutHeading}>Innovating for a Cleaner, Greener Planet</h2>
          </div>
          
          <div className={styles.aboutGrid}>
            <div className={styles.tabsCol}>
              <div className={styles.tabSelector}>
                {ABOUT_TABS.map((tab, idx) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    className={`${styles.tabBtn} ${activeTab === idx ? styles.activeTab : ""}`}
                  >
                    {tab.title}
                  </button>
                ))}
              </div>
              <div className={styles.tabContentWrapper}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className={styles.tabContent}
                  >
                    <p>{ABOUT_TABS[activeTab].content}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            
            <div className={styles.videoCol}>
              <div className={styles.videoWrapper}>
                {/* Placeholder Video Thumbnail */}
                <div className={styles.videoPlaceholder}>Video Thumbnail</div>
                <button className={styles.playBtn} aria-label="Play Video">
                  <Play className={styles.playIcon} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MANUFACTURING PROCESS */}
      <div className={styles.processSection}>
        <div className={styles.processHeader}>
          <span className={styles.processEyebrow}>Work Process</span>
          <h2 className={styles.processHeading}>Our Manufacturing Process for High-Efficiency Solar Modules</h2>
          <p className={styles.processIntro}>
            We utilize advanced cell technology, including TOPCon and Mono Bifacial architectures, to deliver higher energy yield and superior longevity. Every step of our automated process is engineered for perfection.
          </p>
        </div>
        <DarkTimeline 
          title=""
          steps={PROCESS_STEPS}
        />
      </div>

      {/* 4. TESTIMONIALS */}
      <section className={styles.testimonials}>
        <div className={styles.container}>
          <h2 className={styles.testimonialsHeading}>What Our Customers Say</h2>
          <div className={styles.testimonialGrid}>
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className={styles.testimonialCard}>
                <p className={styles.quote}>&quot;{t.quote}&quot;</p>
                <div className={styles.authorRow}>
                  <div className={styles.authorImgWrapper}>
                    <div className={styles.authorImgPlaceholder}></div>
                  </div>
                  <div className={styles.authorInfo}>
                    {/* Placeholder name/role - update before launch */}
                    <h3 className={styles.authorName}>{t.name}</h3>
                    <span className={styles.authorRole}>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BLOG / INSIGHTS TEASER */}
      <BlogTeaser />

      {/* 6. CTA BAND */}
      <CallToAction 
        heading="Ready to transition to solar?" 
        buttonText="Get in Touch" 
        href="/contact" 
        buttonStyle="btn-primary" 
      />
    </main>
  );
}
