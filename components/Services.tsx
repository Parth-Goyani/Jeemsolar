"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import styles from "./Services.module.css";

const SERVICES = [
  {
    id: "manufacturing",
    title: "Solar Manufacturing",
    heading: "Precision Engineered Solar Panels",
    checklist: [
      "Fully automated robotic facilities",
      "Ultra-high efficiency modules",
      "Zero defect tolerance",
      "Tested for toughest environments"
    ],
    image: "/images/services/manufacturing.jpg"
  },
  {
    id: "technology",
    title: "Advanced Technology",
    heading: "Next-Gen Cell Architecture",
    checklist: [
      "TOPCon and Heterojunction (HJT)",
      "Breaking efficiency barriers",
      "Maximum photon capture",
      "Enhanced low-light performance"
    ],
    image: "/images/services/technology.jpg"
  },
  {
    id: "supply",
    title: "Global Supply",
    heading: "Seamless Logistics & Delivery",
    checklist: [
      "Integrated global supply chain",
      "Utility-scale components",
      "On-time delivery guaranteed",
      "Secure intact transit"
    ],
    image: "/images/services/logistics.jpg"
  },
  {
    id: "oem",
    title: "OEM Solutions",
    heading: "Custom Manufacturing Partnerships",
    checklist: [
      "Leading global brand partnerships",
      "White-label solar solutions",
      "Strict quality standard adherence",
      "Proprietary design protection"
    ],
    image: "/images/services/oem.jpg"
  }
];

export default function Services() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Our Services</span>
          <h2 className={styles.heading}>Our Solar Energy Services</h2>
        </div>

        <div className={styles.tabSelector}>
          {SERVICES.map((service, idx) => (
            <button
              key={service.id}
              onClick={() => setActiveTab(idx)}
              className={`${styles.tabBtn} ${activeTab === idx ? styles.activeTab : ""}`}
            >
              {service.title}
            </button>
          ))}
        </div>

        <div className={styles.tabContentWrapper}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={`${styles.tabContent} ${activeTab % 2 !== 0 ? styles.reverse : ""}`}
            >
              <div className={styles.imageCol}>
                <div className={styles.imagePlaceholder}>
                  <span>Image Placeholder</span>
                </div>
              </div>
              
              <div className={styles.textCol}>
                <h3 className={styles.contentHeading}>{SERVICES[activeTab].heading}</h3>
                <ul className={styles.checklist}>
                  {SERVICES[activeTab].checklist.map((item, i) => (
                    <li key={i} className={styles.checkItem}>
                      <div className={styles.checkIcon}>
                        <Check className="h-4 w-4" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/services" className={`btn-outline ${styles.moreBtn}`}>
                  More Services
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
