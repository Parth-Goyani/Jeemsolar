import Image from "next/image";
import styles from "./DarkTimeline.module.css";

interface Step {
  phase: string;
  title: string;
  description: string;
  image?: string;
}

interface DarkTimelineProps {
  title: string;
  steps: Step[];
}

export default function DarkTimeline({ title, steps }: DarkTimelineProps) {
  // Use inline style for dynamic desktop columns but handle responsiveness in CSS
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>{title}</h2>
        <div className={styles.grid} style={{ "--desktop-cols": Math.min(steps.length, 4) } as React.CSSProperties}>
          {steps.map((step, index) => (
            <div key={index} className={styles.step}>
              <div className={styles.phase}>{step.phase}</div>
              {step.image && (
                <div className={styles.imageWrapper}>
                  <Image src={step.image} alt={step.title} fill className={styles.stepImage} />
                </div>
              )}
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

