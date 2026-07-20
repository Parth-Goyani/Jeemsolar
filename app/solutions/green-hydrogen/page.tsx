"use client";

import CallToAction from "@/components/CallToAction";
import { Sun, Zap, TestTube, ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import styles from "./GreenHydrogen.module.css";

const HYDROGEN_STEPS = [
  {
    title: "Solar Energy",
    description: "High-efficiency bifacial modules generate low-cost, 100% renewable electricity at scale.",
    icon: <Sun className={styles.stepIcon} />
  },
  {
    title: "Electrolysis",
    description: "This clean solar power is used to split water into Hydrogen and Oxygen via advanced electrolyzers.",
    icon: (
      <div className={styles.iconWithBadge}>
        <Zap className={styles.stepIcon} />
        <span className={styles.h2Badge}>H2</span>
      </div>
    )
  },
  {
    title: "Green Hydrogen",
    description: "The resulting zero-carbon fuel is compressed and ready for heavy industry, transport, or long-term energy storage.",
    icon: <TestTube className={styles.stepIcon} />
  }
];

export default function GreenHydrogenPage() {
  return (
    <main className={styles.main}>
      {/* 1. HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <div className={styles.breadcrumb}>Home &gt; Solutions &gt; Green Hydrogen</div>
          <span className={styles.eyebrow}>The Future of Clean Fuel</span>
          <h1 className={styles.heroTitle}>Green Hydrogen Powered by Solar</h1>
          <p className={styles.heroIntro}>
            Leverage our high-efficiency solar infrastructure to power large-scale electrolysis. By converting abundant sunlight directly into zero-emission green hydrogen, we are fueling the next generation of global decarbonization.
          </p>
        </div>
      </section>

      {/* 2. FROM SUNLIGHT TO MOLECULE */}
      <section className={styles.flowSection}>
        <div className={styles.container}>
          <div className={styles.flowHeader}>
            <h2 className={styles.flowHeading}>From Sunlight to Molecule</h2>
            <p className={styles.flowIntro}>
              Our integrated approach ensures the most cost-effective transition from solar generation to usable hydrogen fuel.
            </p>
          </div>

          <div className={styles.flowGrid}>
            {HYDROGEN_STEPS.map((step, idx) => (
              <div key={idx} className={styles.flowItemWrapper}>
                <div className={styles.flowCard}>
                  <div className={styles.iconWrapper}>
                    {step.icon}
                  </div>
                  <h3 className={styles.flowTitle}>{step.title}</h3>
                  <p className={styles.flowDesc}>{step.description}</p>
                </div>
                {/* Arrow Connector (hidden on last item and mobile) */}
                {idx < HYDROGEN_STEPS.length - 1 && (
                  <div className={styles.flowConnector}>
                    <div className={styles.connectorLine}></div>
                    <ArrowRight className={styles.connectorArrow} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY SOLAR IS KEY TO HYDROGEN */}
      <section className={styles.whySection}>
        <div className={styles.container}>
          <div className={styles.whyGrid}>
            <div className={styles.whyContent}>
              <h2 className={styles.whyHeading}>Why Solar is Key to Hydrogen?</h2>
              <p className={styles.whyIntro}>
                The cost of electricity is the single largest variable in green hydrogen production. By deploying Jeem Energy Solar&apos;s ultra-efficient, utility-scale photovoltaic panels, we drastically reduce the levelized cost of energy (LCOE), making green hydrogen an economically viable alternative to fossil fuels.
              </p>
              <ul className={styles.checklist}>
                <li className={styles.checklistItem}>
                  <Check className={styles.checkIcon} />
                  <span>Zero Carbon Emissions</span>
                </li>
                <li className={styles.checklistItem}>
                  <Check className={styles.checkIcon} />
                  <span>Energy Storage Capabilities</span>
                </li>
                <li className={styles.checklistItem}>
                  <Check className={styles.checkIcon} />
                  <span>Decarbonizing Heavy Industry</span>
                </li>
              </ul>
            </div>
            
            <div className={styles.whyImageCol}>
              <div className={styles.whyImageWrapper}>
                <Image src="/hero-bg.png" alt="Solar Hydrogen Facility" fill className={styles.whyImage} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA BAND */}
      <CallToAction 
        heading="Ready to power the hydrogen economy?" 
        description="Connect with our specialists to design a hybrid solar-hydrogen facility."
        buttonText="Get in Touch" 
        href="/contact" 
        buttonStyle="btn-primary" 
      />
    </main>
  );
}
