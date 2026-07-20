"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Image from "next/image";
import styles from "./ProcessSteps.module.css";

interface Step {
  number: string;
  title: string;
  tags: string[];
  description: string;
  checklist: string[];
  image: string;
}

interface ProcessStepsProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  steps: Step[];
}

export default function ProcessSteps({ eyebrow, heading, intro, steps }: ProcessStepsProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {(eyebrow || heading || intro) && (
          <div className={styles.header}>
            {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
            {heading && <h2 className={styles.heading}>{heading}</h2>}
            {intro && <p className={styles.intro}>{intro}</p>}
          </div>
        )}

        <div className={styles.stepsWrapper}>
          {steps.map((step, idx) => {
            const isReversed = idx % 2 !== 0;
            return (
              <motion.div 
                key={idx}
                className={`${styles.stepRow} ${isReversed ? styles.reversed : ""}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
              >
                <div className={styles.imageCol}>
                  <div className={styles.imageWrapper}>
                    <Image src={step.image} alt={step.title} fill className={styles.image} />
                  </div>
                </div>
                
                <div className={styles.contentCol}>
                  <div className={styles.stepNumber}>{step.number}</div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  
                  {step.tags && step.tags.length > 0 && (
                    <div className={styles.tagsRow}>
                      {step.tags.map((tag, tIdx) => (
                        <span key={tIdx} className={styles.tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                  
                  <p className={styles.stepDesc}>{step.description}</p>
                  
                  {step.checklist && step.checklist.length > 0 && (
                    <ul className={styles.checklist}>
                      {step.checklist.map((item, cIdx) => (
                        <li key={cIdx} className={styles.checklistItem}>
                          <Check className={styles.checkIcon} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
