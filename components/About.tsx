"use client";

import { motion } from "framer-motion";
import { Factory, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Left Column */}
        <div className={styles.leftColumn}>
          <span className={styles.eyebrow}>About Us</span>
          <motion.h2
            className={styles.heading}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Driving the Future of Solar Manufacturing
          </motion.h2>
          
          <motion.p
            className={styles.description}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            Jeem Energy Solar is a leading solar panel manufacturer focused on precision engineering. Our state-of-the-art manufacturing facility produces high-efficiency modules built for reliability, durability, and long-term performance. We strive for excellence in every watt generated.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            style={{ marginTop: "32px" }}
          >
            <Link href="/about" className="btn btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
              Learn More
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className={styles.rightColumn}>
          {/* Stat 1 */}
          <motion.div
            className={styles.statCard}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          >
            <div className={styles.statIconWrapper}>
              <Factory className="h-6 w-6" />
            </div>
            <span className={styles.statValue}>600 MW</span>
            <span className={styles.statLabel}>Manufacturing Capacity</span>
          </motion.div>

          {/* Stat 2 */}
          <motion.div
            className={styles.statCard}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.4 }}
          >
            <div className={styles.statIconWrapper}>
              <Zap className="h-6 w-6" />
            </div>
            <span className={styles.statValue}>550W+</span>
            <span className={styles.statLabel}>Power Output</span>
          </motion.div>


        </div>
      </div>
    </section>
  );
}
