"use client";

import Link from "next/link";
import styles from "./BlogTeaser.module.css";

const DEFAULT_BLOG_POSTS = [
  {
    id: "post-1",
    title: "The Future of Bifacial Solar Panels in Commercial Projects",
    date: "August 12, 2026",
    category: "Technology",
  },
  {
    id: "post-2",
    title: "How Automated Manufacturing is Driving Down Solar Costs",
    date: "July 28, 2026",
    category: "Industry Insights",
  },
  {
    id: "post-3",
    title: "Understanding TOPCon: The Next Big Leap in Efficiency",
    date: "June 15, 2026",
    category: "Innovation",
  }
];

export default function BlogTeaser() {
  return (
    <section className={styles.blogTeaser}>
      <div className={styles.container}>
        <div className={styles.blogHeader}>
          <h2 className={styles.blogHeading}>Latest Insights</h2>
          <Link href="/blog" className="btn-outline">
            View All News
          </Link>
        </div>
        <div className={styles.blogGrid}>
          {DEFAULT_BLOG_POSTS.map((post) => (
            <div key={post.id} className={styles.blogCard}>
              <div className={styles.blogImgWrapper}>
                <div className={styles.blogImgPlaceholder}></div>
              </div>
              <div className={styles.blogContent}>
                <div className={styles.blogMeta}>
                  <span className={styles.blogCategory}>{post.category}</span>
                  <span className={styles.blogDate}>{post.date}</span>
                </div>
                <h3 className={styles.blogTitle}>{post.title}</h3>
                <Link href={`/blog/${post.id}`} className={styles.readMore}>
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
