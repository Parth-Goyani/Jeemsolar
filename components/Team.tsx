"use client";

import { motion } from "framer-motion";
import { Briefcase, MessageCircle, Hash } from "lucide-react";
import styles from "./Team.module.css";

interface TeamMember {
  name: string;
  title: string;
  image?: string;
}

interface TeamProps {
  heading?: string;
  eyebrow?: string;
  members?: TeamMember[];
}

const DEFAULT_TEAM = [
  {
    name: "Elena Rostova",
    title: "Founder & CEO",
    image: "/images/team/elena.jpg",
  },
  {
    name: "Marcus Chen",
    title: "Chief Technology Officer",
    image: "/images/team/marcus.jpg", 
  },
  {
    name: "Sarah Jenkins",
    title: "Head of Global Supply",
    image: "/images/team/sarah.jpg",
  },
  {
    name: "David Alaba",
    title: "Lead Solar Engineer",
    image: "/images/team/david.jpg",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: import("framer-motion").Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export default function Team({
  heading = "Expert Team Members",
  eyebrow = "Our Team",
  members = DEFAULT_TEAM
}: TeamProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{eyebrow}</span>
          <motion.h2 
            className={styles.heading}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            {heading}
          </motion.h2>
        </div>

        <motion.div 
          className={styles.grid}
          style={{ gridTemplateColumns: `repeat(${Math.min(members.length, 4)}, 1fr)` }}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {members.map((member, idx) => (
            <motion.div key={idx} variants={itemVariants} className={styles.card}>
              <div className={styles.imageWrapper}>
                <div className={styles.placeholderImg}>Photo</div>
                <div className={styles.overlay}>
                  <div className={styles.socialRow}>
                    <a href="https://linkedin.com/company/jeem-energy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
                      <Briefcase className="h-4 w-4" />
                    </a>
                    <a href="https://facebook.com/jeemenergy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook">
                      <MessageCircle className="h-4 w-4" />
                    </a>
                    <a href="https://twitter.com/jeemenergy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Twitter">
                      <Hash className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
              <div className={styles.info}>
                <h3 className={styles.name}>{member.name}</h3>
                <p className={styles.title}>{member.title}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
