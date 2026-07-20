"use client";

import CallToAction from "@/components/CallToAction";
import { Leaf, TrendingUp, Factory, MapPin, Clock } from "lucide-react";
import styles from "./Career.module.css";

const CAREER_PILLARS = [
  {
    title: "Impactful Work",
    description: "Every module we manufacture contributes directly to a greener planet and a sustainable energy future.",
    icon: <Leaf className={styles.pillarIcon} />
  },
  {
    title: "Growth Culture",
    description: "We invest in our people through continuous learning programs and clear pathways for career advancement.",
    icon: <TrendingUp className={styles.pillarIcon} />
  },
  {
    title: "State-of-the-Art",
    description: "Work in a modern, highly automated manufacturing environment pushing the boundaries of solar tech.",
    icon: <Factory className={styles.pillarIcon} />
  }
];

const OPENINGS = [
  {
    title: "Sales Manager (Solar)",
    location: "New Delhi, India",
    type: "Full Time"
  },
  {
    title: "Production Engineer",
    location: "Manufacturing Plant, Gujarat",
    type: "Full Time"
  },
  {
    title: "Quality Control Specialist",
    location: "Manufacturing Plant, Gujarat",
    type: "Full Time"
  }
];

export default function CareerPage() {
  return (
    <main className={styles.main}>
      {/* 1. HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <div className={styles.breadcrumb}>Home &gt; People &gt; Career</div>
          <span className={styles.eyebrow}>We Are Hiring</span>
          <h1 className={styles.heroTitle}>Power Your Career</h1>
          <p className={styles.heroIntro}>
            Join the passionate team driving the renewable energy revolution. At Jeem Energy Solar, you&apos;ll find more than a job—you&apos;ll find a purpose.
          </p>
        </div>
      </section>

      {/* 2. 3 PILLARS */}
      <section className={styles.pillarsSection}>
        <div className={styles.container}>
          <div className={styles.pillarsGrid}>
            {CAREER_PILLARS.map((pillar, idx) => (
              <div key={idx} className={styles.pillarCard}>
                <div className={styles.iconWrapper}>
                  {pillar.icon}
                </div>
                <h2 className={styles.pillarTitle}>{pillar.title}</h2>
                <p className={styles.pillarDesc}>{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CURRENT OPENINGS */}
      <section className={styles.openingsSection}>
        <div className={styles.container}>
          <div className={styles.openingsHeader}>
            <h2 className={styles.openingsHeading}>Current Openings</h2>
          </div>
          
          <div className={styles.openingsList}>
            {OPENINGS.map((job, idx) => (
              <div key={idx} className={styles.jobCard}>
                <div className={styles.jobInfo}>
                  <h3 className={styles.jobTitle}>{job.title}</h3>
                  <div className={styles.jobMeta}>
                    <div className={styles.metaItem}>
                      <MapPin className={styles.metaIcon} />
                      <span>{job.location}</span>
                    </div>
                    <div className={styles.metaItem}>
                      <Clock className={styles.metaIcon} />
                      <span>{job.type}</span>
                    </div>
                  </div>
                </div>
                <div className={styles.jobAction}>
                  <a 
                    href={`mailto:careers@jeemenergy.com?subject=Application%20for%20${encodeURIComponent(job.title)}`}
                    className="btn-primary"
                  >
                    Apply Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLOSING CTA */}
      <CallToAction 
        heading="Don't See the Right Fit?" 
        description="We are always looking for talented people to join our mission. Send us your resume for future opportunities."
        buttonText="Email Your CV" 
        href="mailto:careers@jeemenergy.com?subject=General%20Career%20Inquiry" 
        buttonStyle="btn-primary" 
      />
    </main>
  );
}
