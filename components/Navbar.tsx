"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  {
    label: "Company",
    dropdown: [
      { label: "About Us", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Awards & Certification", href: "/awards-certification" },
    ],
  },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Products", href: "/manufacturing" },
  {
    label: "Solutions",
    dropdown: [
      { label: "EPC", href: "/solutions/epc" },
      { label: "Energy Storage", href: "/solutions/energy-storage" },
      { label: "Green Hydrogen", href: "/solutions/green-hydrogen" },
    ],
  },
  {
    label: "People",
    dropdown: [
      { label: "Life at Company", href: "/life-at-company" },
      { label: "Careers", href: "/career" },
    ],
  },
  { label: "Network", href: "/network" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  
  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    // Initialize
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  // Close menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleDropdown = (label: string) => {
    if (openDropdown === label) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(label);
    }
  };

  const isTransparent = isHome && !isScrolled;

  return (
    <header 
      className={`${styles.navbar} ${isHome ? styles.homeLayout : ""} ${isTransparent ? styles.transparent : ""}`}
    >
      <div className={styles.navContainer}>
        {/* Logo */}
        <Link href="/" className={styles.logoContainer}>
          <span className={styles.logoText}>Jeem Energy Solar</span>
        </Link>

        {/* Desktop Menu */}
        <ul className={styles.desktopMenu}>
          {NAV_LINKS.map((link) => (
            <li key={link.label} className={styles.navItem}>
              {link.dropdown ? (
                <>
                  <button className={styles.navLink}>
                    {link.label}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  <div className={styles.dropdownMenu}>
                    {link.dropdown.map((dropLink) => (
                      <Link
                        key={dropLink.label}
                        href={dropLink.href}
                        className={styles.dropdownLink}
                      >
                        {dropLink.label}
                        <ChevronRight className={`h-3.5 w-3.5 ${styles.dropdownIcon}`} />
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link href={link.href!} className={styles.navLink}>
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button 
          className={styles.mobileToggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={styles.mobileOverlay}
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={styles.mobileDrawer}
          >
            <div className={styles.drawerHeader}>
              <Link href="/" className={styles.logoContainer} onClick={() => setIsOpen(false)}>
                <span className={styles.logoText}>
                  Jeem<span className={styles.logoHighlight}>Energy</span>
                </span>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className={styles.closeButton}
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className={styles.mobileNav}>
              {NAV_LINKS.map((link) => (
                <div key={link.label} className={styles.mobileNavItem}>
                  {link.dropdown ? (
                    <>
                      <button
                        onClick={() => toggleDropdown(link.label)}
                        className={styles.mobileNavLink}
                      >
                        {link.label}
                        <motion.div
                          animate={{ rotate: openDropdown === link.label ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="h-5 w-5 text-slate-400" />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {openDropdown === link.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className={styles.mobileDropdown}
                          >
                            {link.dropdown.map((dropLink) => (
                              <Link
                                key={dropLink.label}
                                href={dropLink.href}
                                onClick={() => setIsOpen(false)}
                                className={styles.mobileDropdownLink}
                              >
                                {dropLink.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={link.href!}
                      onClick={() => setIsOpen(false)}
                      className={styles.mobileNavLink}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className={styles.mobileBottom}>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
