import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import Services from "@/components/Services";
import Projects from "@/components/Projects";

import CallToAction from "@/components/CallToAction";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Jeem Energy Solar",
            "url": "https://jeemenergy.com",
            "logo": "https://jeemenergy.com/logo.png",
            "description": "High-efficiency solar module manufacturer.",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+1-800-123-4567",
              "contactType": "customer service"
            }
          })
        }}
      />
      
      {/* 1 & 2. HERO + STAT STRIP */}
      <Hero />
      
      {/* 3. ABOUT */}
      <About />
      
      {/* 4. WHY CHOOSE US */}
      <Features />
      
      {/* 5. MID-PAGE CTA STRIP */}
      <CallToAction 
        heading="Get Free Consultancy" 
        description="+1 (800) 123-4567" 
        buttonText="Contact Us" 
        href="/contact" 
        buttonStyle="btn-outline" 
      />
      
      {/* 6. TECH/FACTS BANNER */}
      <section className={styles.techBanner}>
        <div className={styles.techContainer}>
          <div className={styles.techHeader}>
            <span className={styles.techEyebrow}>Facts Number</span>
            <h2 className={styles.techHeading}>Powering Global Solar Markets</h2>
            <p className={styles.techLine}>Advanced technologies engineered to deliver maximum yield in any condition.</p>
          </div>
          <div className={styles.techPills}>
            <div className={styles.pill}>Mono Bifacial</div>
            <div className={styles.pill}>TOPCon</div>
            <div className={styles.pill}>Heterojunction (HJT)</div>
          </div>
        </div>
      </section>
      
      {/* 7. SERVICES */}
      <Services />
      
      {/* 8. LATEST PROJECTS */}
      <Projects />
      
      
      {/* 10. STATS STRIP #2 */}
      <section className={styles.statsTwoSection}>
        <div className={styles.statsTwoContainer}>
          <div className={styles.statTwoItem}>
            <div className={styles.statTwoNum}>450+</div>
            <div className={styles.statTwoLabel}>Team Members</div>
          </div>
          <div className={styles.statTwoItem}>
            <div className={styles.statTwoNum}>1,200+</div>
            <div className={styles.statTwoLabel}>Projects Delivered</div>
          </div>
          <div className={styles.statTwoItem}>
            <div className={styles.statTwoNum}>98%</div>
            <div className={styles.statTwoLabel}>Happy Clients</div>
          </div>
          <div className={styles.statTwoItem}>
            <div className={styles.statTwoNum}>15</div>
            <div className={styles.statTwoLabel}>Years Active</div>
          </div>
        </div>
      </section>
      
      {/* 11. CTA BAND */}
      <CallToAction 
        heading="Got a Project in Mind?" 
        buttonText="Let's Talk" 
        href="/contact" 
        buttonStyle="btn-primary" 
      />
    </main>
  );
}
