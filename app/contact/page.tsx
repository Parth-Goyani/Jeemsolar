"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Hash, Briefcase, Loader2 } from "lucide-react";
import styles from "./Contact.module.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: ""
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://jeemenergy.com/" },
              { "@type": "ListItem", "position": 2, "name": "Contact Us", "item": "https://jeemenergy.com/contact" }
            ]
          })
        }}
      />
      {/* 1. Header/Banner */}
      <section className={styles.banner}>
        <div className={styles.bannerContent}>
          <div className={styles.breadcrumb}>Home &gt; Reach Us</div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.eyebrow}>Get in Touch</div>
            <h1 className={styles.bannerTitle}>Let&apos;s Talk About Your Project</h1>
            <p className={styles.bannerIntro}>
              Whether you are exploring solar solutions for your commercial facility, 
              interested in distributing our industry-leading modules, or looking to 
              launch your career with us, we want to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Contact Split Section */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            
            {/* Left Column: Info Cards */}
            <motion.div 
              className={styles.infoColumn}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.infoRow}>
                <div className={styles.infoIconWrapper}>
                  <Phone className="h-6 w-6" />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>Phone Number</span>
                  <span className={styles.infoValue}>+1 (800) 123-4567</span>
                </div>
              </div>

              <div className={styles.infoRow}>
                <div className={styles.infoIconWrapper}>
                  <Mail className="h-6 w-6" />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>Email Us Here</span>
                  <span className={styles.infoValue}>hello@jeemenergy.com</span>
                </div>
              </div>

              <div className={styles.infoRow}>
                <div className={styles.infoIconWrapper}>
                  <MapPin className="h-6 w-6" />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>Office Address</span>
                  <span className={styles.infoValue}>123 Solar Way, Tech District<br/>Austin, TX 78701</span>
                </div>
              </div>

              {/* Social Icons */}
              <div className={styles.socialRow}>
                <a href="https://facebook.com/jeemenergy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook">
                  <MessageCircle className="h-5 w-5" />
                </a>
                <a href="https://youtube.com/jeemenergy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="YouTube">
                  <Hash className="h-5 w-5" />
                </a>
                <a href="https://linkedin.com/company/jeem-energy" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
                  <Briefcase className="h-5 w-5" />
                </a>
              </div>
            </motion.div>

            {/* Right Column: Contact Form */}
            <motion.div 
              className={styles.formColumn}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} noValidate>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.formLabel}>Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    className={`${styles.formInput} ${errors.name ? styles.inputError : ''}`}
                    placeholder="John Doe"
                  />
                  {errors.name && <span className={styles.errorText}>{errors.name}</span>}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.formLabel}>Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    className={`${styles.formInput} ${errors.email ? styles.inputError : ''}`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="phone" className={styles.formLabel}>Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    className={styles.formInput}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject" className={styles.formLabel}>Subject / Reason *</label>
                  <select 
                    id="subject" 
                    name="subject" 
                    value={formData.subject}
                    onChange={handleChange}
                    className={styles.formSelect}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Dealership">Dealership / Partnership</option>
                    <option value="Career">Career Opportunities</option>
                    <option value="EPC Project">EPC Project Supply</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.formLabel}>Your Message *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleChange}
                    className={`${styles.formTextarea} ${errors.message ? styles.inputError : ''}`}
                    placeholder="How can we help you?"
                  />
                  {errors.message && <span className={styles.errorText}>{errors.message}</span>}
                </div>

                <button 
                  type="submit" 
                  className="btn-primary"
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', border: 'none', cursor: 'pointer' }}
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" style={{ animation: "spin 1s linear infinite" }} />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>

                {status === 'success' && (
                  <div className={`${styles.formStatus} ${styles.statusSuccess}`}>
                      Your message has been sent successfully. We&apos;ll get back to you shortly.
                  </div>
                )}
                {status === 'error' && (
                  <div className={`${styles.formStatus} ${styles.statusError}`}>
                    Oops! Something went wrong. Please try again later.
                  </div>
                )}
              </form>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. Map Section */}
      <section className={styles.mapSection}>
        <motion.div 
          className={styles.mapContainer}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110204.60634676449!2d-97.8286950346387!3d30.307760920401017!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b599a0cc032f%3A0x5d9b464bd469d57a!2sAustin%2C%20TX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
            className={styles.mapIframe}
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Jeem Energy Solar Headquarters Location"
          ></iframe>
        </motion.div>
      </section>
    </main>
  );
}
