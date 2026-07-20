"use client";

import { motion } from "framer-motion";
import styles from "./Features.module.css";

const FEATURES = [
  {
    title: "Our Edge",
    description: "Industry-leading warranties with unparalleled reliability and a track record of proven success across massive deployments.",
  },
  {
    title: "Sustainable Design",
    description: "Engineered from eco-friendly materials with a minimized carbon footprint throughout the entire manufacturing process.",
  },
  {
    title: "High Performance",
    description: "Cutting-edge cell architecture ensuring maximum energy yield and unmatched efficiency even in low-light conditions.",
  },
  {
    title: "Trusted Manufacturer",
    description: "Certified globally by top tier energy boards, trusted by thousands of businesses and residential properties worldwide.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants: import("framer-motion").Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Features() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Why Choose Us</span>
          <motion.h2 
            className={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Benefits to Save Energy
          </motion.h2>
        </div>

        <motion.div 
          className={styles.capList}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {FEATURES.map((feature, idx) => (
            <motion.div key={feature.title} variants={itemVariants} className={styles.capRow}>
              <div className={styles.idx}>0{idx + 1}</div>
              <h3 className={styles.rowTitle}>{feature.title}</h3>
              <p className={styles.rowDesc}>{feature.description}</p>
              <div className={styles.tag}>BENEFIT</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
