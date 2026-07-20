"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import styles from "./Projects.module.css";

const PROJECTS = [
  {
    id: "residential-valley",
    title: "Green Valley Residential Estate",
    category: "Residential",
    image: "/images/projects/residential.jpg"
  },
  {
    id: "commercial-logistics",
    title: "Global Freight Logistics Hub",
    category: "Commercial",
    image: "/images/projects/commercial.jpg"
  },
  {
    id: "utility-desert",
    title: "Nevada Sun Utility Array",
    category: "Utility Scale",
    image: "/images/projects/utility.jpg"
  },
  {
    id: "industrial-park",
    title: "TechPark Rooftop Installation",
    category: "Industrial",
    image: "/images/projects/industrial.jpg"
  },
  {
    id: "municipal-solar",
    title: "City Water Treatment Solar",
    category: "Municipal",
    image: "/images/projects/municipal.jpg"
  },
  {
    id: "agro-solar",
    title: "Agrivoltaics Pilot Farm",
    category: "Agricultural",
    image: "/images/projects/agricultural.jpg"
  }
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

export default function Projects() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.eyebrow}>Latest Project</span>
            <motion.h2 
              className={styles.heading}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              Our Latest Projects
            </motion.h2>
            <p className={styles.description}>
              Explore our recent installations powering communities and industries globally.
            </p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className={styles.headerRight}
          >
            <Link href="/projects" className={styles.viewAllButton}>
              View All Projects
              <ArrowRight className={`h-4 w-4 ${styles.viewAllIcon}`} />
            </Link>
          </motion.div>
        </div>

        <motion.div 
          className={styles.grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {PROJECTS.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <Link href={`/projects/${project.id}`} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <div className={styles.imageInner}>
                    {/* Replaced real image with placeholder div for reliable local dev without assets */}
                    <div className={styles.placeholderImg}>Image Placeholder</div>
                  </div>
                </div>
                
                <div className={styles.content}>
                  <span className={styles.categoryTag}>{project.category}</span>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
