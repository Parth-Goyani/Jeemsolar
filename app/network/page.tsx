"use client";

import CallToAction from "@/components/CallToAction";
import { ArrowRight, BarChart2, BookOpen, Truck } from "lucide-react";
import Image from "next/image";
import styles from "./Network.module.css";

const FACTORY_STEPS = [
  {
    title: "Precision Manufacturing",
    description: "Produced using highly automated production technology ensuring consistent quality.",
    image: "/hero-bg.png"
  },
  {
    title: "Secure Packaging",
    description: "Modules are meticulously packed to prevent micro-cracks or damage during transit.",
    image: "/project_commercial.png"
  },
  {
    title: "Nationwide Delivery",
    description: "Dispatched via a trusted logistics network directly to distributors and project sites.",
    image: "/project_residential.png"
  }
];

const PARTNERS = [
  {
    title: "Channel Partners",
    description: "Empowering local dealers with high-efficiency, residential-focused solar modules.",
    image: "/hero-bg.png"
  },
  {
    title: "EPC Companies",
    description: "Direct factory supply for large-scale commercial and industrial solar projects.",
    image: "/project_commercial.png"
  },
  {
    title: "Regional Distributors",
    description: "Strategic warehousing partners ensuring inventory and stock availability across regions.",
    image: "/project_residential.png"
  }
];

const BENEFITS = [
  {
    title: "Growth Support",
    description: "Access marketing materials, exclusive lead sharing, and regional branding support.",
    icon: <BarChart2 className={styles.benefitIcon} />
  },
  {
    title: "Technical Training",
    description: "Regular technical workshops on new product technology and installation best practices.",
    icon: <BookOpen className={styles.benefitIcon} />
  },
  {
    title: "Priority Dispatch",
    description: "Fast-track order processing and priority inventory allocation for registered partners.",
    icon: <Truck className={styles.benefitIcon} />
  }
];

export default function NetworkPage() {
  return (
    <main className={styles.main}>
      {/* 1. HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <div className={styles.breadcrumb}>Home &gt; Network</div>
          <span className={styles.eyebrow}>Nationwide Reach</span>
          <h1 className={styles.heroTitle}>Powering [Country], One Module at a Time</h1>
          <p className={styles.heroIntro}>
            We seamlessly connect our advanced manufacturing facility with a rapidly growing, robust network of trusted distributors and EPC partners across the country.
          </p>
          <div className={styles.statHighlights}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>[X] MW</span>
              <span className={styles.statLabel}>Annual Capacity</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>24/7</span>
              <span className={styles.statLabel}>Logistics Support</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>100%</span>
              <span className={styles.statLabel}>Quality Certified</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FROM FACTORY TO ROOFTOP */}
      <section className={styles.flowSection}>
        <div className={styles.container}>
          <div className={styles.flowHeader}>
            <h2 className={styles.flowHeading}>From Factory to Rooftop</h2>
            <p className={styles.flowIntro}>
              Our streamlined supply chain ensures that our high-performance modules reach you safely and on time.
            </p>
          </div>
          
          <div className={styles.flowGrid}>
            {FACTORY_STEPS.map((step, idx) => (
              <div key={idx} className={styles.flowItemWrapper}>
                <div className={styles.flowCard}>
                  <div className={styles.flowImageWrapper}>
                    <Image src={step.image} alt={step.title} fill className={styles.flowImage} />
                  </div>
                  <h3 className={styles.flowTitle}>{step.title}</h3>
                  <p className={styles.flowDesc}>{step.description}</p>
                </div>
                {/* Arrow Connector (hidden on last item and mobile) */}
                {idx < FACTORY_STEPS.length - 1 && (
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

      {/* 3. WHO WE WORK WITH */}
      <section className={styles.partnersSection}>
        <div className={styles.container}>
          <div className={styles.partnersHeader}>
            <h2 className={styles.partnersHeading}>Who We Work With</h2>
          </div>
          
          <div className={styles.partnersGrid}>
            {PARTNERS.map((partner, idx) => (
              <div key={idx} className={styles.partnerCard}>
                <div className={styles.partnerImageWrapper}>
                  <Image src={partner.image} alt={partner.title} fill className={styles.partnerImage} />
                </div>
                <div className={styles.partnerContent}>
                  <h3 className={styles.partnerTitle}>{partner.title}</h3>
                  <p className={styles.partnerDesc}>{partner.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PARTNER BENEFITS */}
      <section className={styles.benefitsSection}>
        <div className={styles.container}>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitsImageCol}>
              <div className={styles.benefitsImageWrapper}>
                <Image src="/hero-bg.png" alt="Logistics Network Map" fill className={styles.benefitsImage} />
              </div>
            </div>
            
            <div className={styles.benefitsContentCol}>
              <h2 className={styles.benefitsHeading}>Partner Benefits</h2>
              <p className={styles.benefitsIntro}>
                Join a winning ecosystem. We provide the tools, support, and premium products you need to scale your solar business profitably.
              </p>
              
              <div className={styles.benefitsList}>
                {BENEFITS.map((benefit, idx) => (
                  <div key={idx} className={styles.benefitItem}>
                    <div className={styles.benefitIconWrapper}>
                      {benefit.icon}
                    </div>
                    <div className={styles.benefitText}>
                      <h3 className={styles.benefitTitle}>{benefit.title}</h3>
                      <p className={styles.benefitDesc}>{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLOSING CTA */}
      <CallToAction 
        heading="Become a Jeem Energy Solar Partner" 
        description="Join a rapidly growing network of solar professionals leading the transition to clean energy."
        buttonText="Apply for Dealership" 
        href="/contact" 
        buttonStyle="btn-primary" 
      />
    </main>
  );
}
