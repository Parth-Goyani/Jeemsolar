"use client";

import CallToAction from "@/components/CallToAction";
import ProcessSteps from "@/components/ProcessSteps";
import BlogTeaser from "@/components/BlogTeaser";
import PageHero from "@/components/PageHero";
import { Factory, Shield, Layers, Cpu } from "lucide-react";
import styles from "./Manufacturing.module.css";

const PROCESS_STEPS = [
  {
    number: "01",
    title: "Cell Testing & Sorting",
    tags: ["Quality Assurance", "Robotics"],
    description: "Every incoming photovoltaic cell is rigorously inspected using advanced EL imaging to detect micro-cracks or defects, ensuring only the highest-grade cells enter the production line.",
    checklist: ["Automated grading system", "100% defect elimination"],
    image: "/hero-bg.png" 
  },
  {
    number: "02",
    title: "Automated Stringing",
    tags: ["Precision Assembly", "High Speed"],
    description: "High-speed robotic stringers precisely solder the cells together. This fully automated process guarantees optimal alignment and minimizes thermal stress on the silicon wafers.",
    checklist: ["Sub-millimeter precision", "Reduced thermal impact"],
    image: "/hero-bg.png"
  },
  {
    number: "03",
    title: "Lay-up & Bussing",
    tags: ["Durability", "Materials"],
    description: "The interconnected cell strings are carefully laid onto the glass and EVA encapsulant. Automated bussing ensures robust electrical connections capable of withstanding decades of harsh environments.",
    checklist: ["Premium encapsulants", "Reinforced connections"],
    image: "/project_commercial.png"
  },
  {
    number: "04",
    title: "Vacuum Lamination",
    tags: ["Weatherproofing", "Thermal Bonding"],
    description: "The module stack is subjected to precise temperature and vacuum pressure, permanently bonding the layers together. This prevents moisture ingress and ensures long-term structural integrity.",
    checklist: ["Multi-stage thermal profile", "Complete moisture seal"],
    image: "/project_residential.png"
  },
  {
    number: "05",
    title: "Framing & Junction Box",
    tags: ["Structural Integrity", "Electrical"],
    description: "Anodized aluminum frames are sealed and pressed onto the laminate for superior mechanical load bearing. The junction box is securely bonded and potted for maximum electrical safety.",
    checklist: ["High wind/snow load rating", "IP68 rated junction box"],
    image: "/hero-bg.png"
  },
  {
    number: "06",
    title: "100% Quality Testing",
    tags: ["Final QA", "Performance"],
    description: "Before packaging, each completed module undergoes a final round of rigorous testing, including a sun simulator flash test and high-pot insulation test, to guarantee power output and safety.",
    checklist: ["Flash testing certified", "Electrical insulation verified"],
    image: "/project_commercial.png"
  }
];

export default function ManufacturingPage() {
  return (
    <main className={styles.main}>
      {/* 1. HERO */}
      <PageHero 
        breadcrumb="Home > Manufacturing"
        badgeIcon={<Factory className="h-5 w-5" />}
        badgeText="2.5 GW Annual Capacity"
        headline="Precision Engineering"
        paragraph="Our fully automated manufacturing facility combines the latest in robotic assembly with machine learning quality control. Every single module undergoes rigorous multi-point testing to ensure flawless structural integrity, backed by an industry-leading 30-year linear power output warranty."
      />

      {/* 2. PROCESS STEPS */}
      <ProcessSteps 
        eyebrow="Our Process"
        heading="6-Step Manufacturing Process"
        intro="From raw material validation to final flash testing, every phase of our manufacturing process is highly optimized and meticulously monitored."
        steps={PROCESS_STEPS}
      />

      {/* 3. BEYOND THE ASSEMBLY LINE */}
      <section className={styles.beyondSection}>
        <div className={styles.container}>
          <div className={styles.beyondHeader}>
            <h2 className={styles.beyondHeading}>Beyond the Assembly Line</h2>
            <p className={styles.beyondIntro}>
              Our commitment to excellence extends far beyond the production floor. We employ industry-leading materials and rigorous testing protocols to ensure decades of reliable performance.
            </p>
          </div>

          <div className={styles.beyondGrid}>
            <div className={styles.beyondCard}>
              <div className={styles.beyondIconWrapper}>
                <Shield className={styles.beyondIcon} />
              </div>
              <h3 className={styles.beyondTitle}>Reliability Testing</h3>
              <ul className={styles.beyondList}>
                <li>
                  <span className={styles.beyondListLabel}>Thermal Cycling</span>
                  <span className={styles.beyondListValue}>Tested -40°C to 85°C</span>
                </li>
                <li>
                  <span className={styles.beyondListLabel}>Damp Heat</span>
                  <span className={styles.beyondListValue}>85% relative humidity</span>
                </li>
                <li>
                  <span className={styles.beyondListLabel}>Mechanical Load</span>
                  <span className={styles.beyondListValue}>5400 Pa / 2400 Pa</span>
                </li>
                <li>
                  <span className={styles.beyondListLabel}>Salt Mist / Ammonia</span>
                  <span className={styles.beyondListValue}>Extreme env certified</span>
                </li>
              </ul>
            </div>

            <div className={styles.beyondCard}>
              <div className={styles.beyondIconWrapper}>
                <Layers className={styles.beyondIcon} />
              </div>
              <h3 className={styles.beyondTitle}>Material Excellence</h3>
              <ul className={styles.beyondList}>
                <li>
                  <span className={styles.beyondListLabel}>Front Glass</span>
                  <span className={styles.beyondListValue}>3.2mm ARC Tempered</span>
                </li>
                <li>
                  <span className={styles.beyondListLabel}>Encapsulant</span>
                  <span className={styles.beyondListValue}>High-Transmittance POE</span>
                </li>
                <li>
                  <span className={styles.beyondListLabel}>Backsheet</span>
                  <span className={styles.beyondListValue}>UV-Resistant Fluoropolymer</span>
                </li>
                <li>
                  <span className={styles.beyondListLabel}>Frame</span>
                  <span className={styles.beyondListValue}>Anodized Aluminum Alloy</span>
                </li>
              </ul>
            </div>

            <div className={styles.beyondCard}>
              <div className={styles.beyondIconWrapper}>
                <Cpu className={styles.beyondIcon} />
              </div>
              <h3 className={styles.beyondTitle}>Our Technology</h3>
              <p className={styles.beyondText}>
                We utilize advanced N-Type TOPCon cell architecture combined with high-density interconnect technologies, resulting in superior light absorption and ultra-low degradation rates.
              </p>
              <div className={styles.chipRow}>
                <span className={styles.chip}>N-Type TOPCon</span>
                <span className={styles.chip}>Bifacial Gain</span>
                <span className={styles.chip}>Multi-Busbar</span>
                <span className={styles.chip}>Zero LID</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BLOG TEASER */}
      <BlogTeaser />

      {/* 5. CTA BAND */}
      <CallToAction 
        heading="Ready to leverage our manufacturing power?" 
        buttonText="Contact Sales" 
        href="/contact" 
        buttonStyle="btn-primary" 
      />
    </main>
  );
}
