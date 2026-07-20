"use client";

import CallToAction from "@/components/CallToAction";
import { Battery, Zap, Shield, ArrowRight } from "lucide-react";
import styles from "./EnergyStorage.module.css";

const CYCLE_STEPS = [
  {
    number: "1",
    title: "Generate",
    description: "PV modules produce clean energy during daylight hours."
  },
  {
    number: "2",
    title: "Store",
    description: "Excess energy is saved in smart batteries for later use."
  },
  {
    number: "3",
    title: "Deploy",
    description: "Use your stored power at night or during grid outages."
  }
];

const STORAGE_FEATURES = [
  {
    title: "Seamless Backup",
    description: "Instant outage detection with automatic switchover to battery power, keeping critical appliances running without interruption.",
    icon: <Shield className={styles.featureIcon} />
  },
  {
    title: "Peak Saving",
    description: "Smart inverters prioritize battery usage during high grid electricity rate periods, maximizing your return on investment.",
    icon: <Zap className={styles.featureIcon} />
  },
  {
    title: "Native Integration",
    description: "Designed for unified performance, monitoring, and single-point warranty claims with Jeem Energy Solar's own photovoltaic modules.",
    icon: <Battery className={styles.featureIcon} />
  }
];

export default function EnergyStoragePage() {
  return (
    <main className={styles.main}>
      {/* 1. HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <div className={styles.breadcrumb}>Home &gt; Solutions &gt; Energy Storage</div>
          <span className={styles.eyebrow}>Smart Energy Management</span>
          <h1 className={styles.heroTitle}>Store the Sun For Later</h1>
          <p className={styles.heroIntro}>
            Bridge the gap between sunset and sunrise. Capture your surplus solar power and deploy it exactly when you need it most, achieving true energy independence and resilience.
          </p>
        </div>
      </section>

      {/* 2. 3-STEP CYCLE */}
      <section className={styles.cycleSection}>
        <div className={styles.container}>
          <div className={styles.cycleGrid}>
            {CYCLE_STEPS.map((step, idx) => (
              <div key={idx} className={styles.cycleItemWrapper}>
                <div className={styles.cycleItem}>
                  <div className={styles.cycleNumber}>{step.number}</div>
                  <h3 className={styles.cycleTitle}>{step.title}</h3>
                  <p className={styles.cycleDesc}>{step.description}</p>
                </div>
                {/* Arrow Connector (hidden on last item and mobile) */}
                {idx < CYCLE_STEPS.length - 1 && (
                  <div className={styles.cycleConnector}>
                    <div className={styles.connectorLine}></div>
                    <ArrowRight className={styles.connectorArrow} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY ADD STORAGE */}
      <section className={styles.whySection}>
        <div className={styles.container}>
          <div className={styles.whyHeader}>
            <h2 className={styles.whyHeading}>Why Add Storage?</h2>
          </div>
          
          <div className={styles.whyGrid}>
            {STORAGE_FEATURES.map((feature, idx) => (
              <div key={idx} className={styles.featureCard}>
                <div className={styles.iconWrapper}>
                  {feature.icon}
                </div>
                <h2 className={styles.featureTitle}>{feature.title}</h2>
                <p className={styles.featureDesc}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING CTA */}
      <CallToAction 
        heading="Ready for Energy Independence?" 
        description="From residential backup to commercial-scale peak shaving, we have a tailored solution for you."
        buttonText="Consult an Expert" 
        href="/contact" 
        buttonStyle="btn-primary" 
      />
    </main>
  );
}
