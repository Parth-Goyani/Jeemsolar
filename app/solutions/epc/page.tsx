"use client";

import CallToAction from "@/components/CallToAction";
import BlogTeaser from "@/components/BlogTeaser";
import Link from "next/link";
import { Check } from "lucide-react";
import Image from "next/image";
import styles from "./Epc.module.css";

const EPC_STEPS = [
  {
    number: "01",
    title: "Engineering",
    tags: ["Site Survey", "3D Design"],
    description: "Our in-house engineers conduct comprehensive shadow analysis and structure design to maximize power generation per square foot, ensuring an optimal layout for every unique site."
  },
  {
    number: "02",
    title: "Procurement",
    tags: ["Direct Supply", "Cost Effective"],
    description: "As the manufacturer, we directly supply high-efficiency modules from our own factory. This eliminates third-party delays, ensuring guaranteed product quality and on-time delivery."
  },
  {
    number: "03",
    title: "Construction",
    tags: ["Installation", "Grid Sync"],
    description: "Our experienced construction teams handle all civil work, mounting, and electrical checks, culminating in seamless grid synchronization and project handover."
  }
];

export default function EpcPage() {
  return (
    <main className={styles.main}>
      {/* 1. HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <div className={styles.breadcrumb}>Home &gt; Solutions &gt; EPC</div>
          <span className={styles.eyebrow}>Complete Solar Solutions</span>
          <h1 className={styles.heroTitle}>End-to-End EPC Services</h1>
          <p className={styles.heroIntro}>
            We deliver turnkey solar power plants from preliminary design to final commissioning. By combining our manufacturing capabilities with expert engineering, we provide a unified, seamless experience.
          </p>
        </div>
      </section>

      {/* 2. 3-STEP PROCESS */}
      <section className={styles.processSection}>
        <div className={styles.container}>
          <div className={styles.processGrid}>
            {EPC_STEPS.map((step, idx) => (
              <div key={idx} className={styles.processCard}>
                <div className={styles.processHeader}>
                  <span className={styles.stepNumber}>{step.number}</span>
                  <div className={styles.tagsRow}>
                    {step.tags.map((tag, tIdx) => (
                      <span key={tIdx} className={styles.tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section className={styles.whySection}>
        <div className={styles.container}>
          <div className={styles.whyGrid}>
            <div className={styles.whyContent}>
              <h2 className={styles.whyHeading}>Why Choose Jeem Energy Solar EPC?</h2>
              <p className={styles.whyIntro}>
                As both the manufacturer and the EPC contractor, we offer an unparalleled advantage. By cutting out the middleman, we provide superior pricing, direct warranty support, and absolute control over the quality of your installation from start to finish.
              </p>
              <ul className={styles.checklist}>
                <li className={styles.checklistItem}>
                  <Check className={styles.checkIcon} />
                  <span>[Placeholder Cert] Approved Manufacturer</span>
                </li>
                <li className={styles.checklistItem}>
                  <Check className={styles.checkIcon} />
                  <span>[Placeholder] GW Production Capacity</span>
                </li>
                <li className={styles.checklistItem}>
                  <Check className={styles.checkIcon} />
                  <span>End-to-End Warranty Support</span>
                </li>
              </ul>
              <Link href="/contact" className="btn-primary">
                Start Your Project
              </Link>
            </div>
            
            <div className={styles.whyImageCol}>
              <div className={styles.whyImageWrapper}>
                <Image src="/project_commercial.png" alt="Commercial Solar Installation" fill className={styles.whyImage} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BLOG TEASER */}
      <BlogTeaser />

      {/* 5. CTA BAND */}
      <CallToAction 
        heading="Ready to build your turnkey power plant?" 
        buttonText="Get a Quote" 
        href="/contact" 
        buttonStyle="btn-primary" 
      />
    </main>
  );
}
