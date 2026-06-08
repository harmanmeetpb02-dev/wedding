import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isSubpage = location.pathname !== '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (isSubpage) {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navClass = `${styles.navbar} ${scrolled ? styles.scrolled : ''} ${isSubpage ? styles.solid : ''}`;
  const containerClass = `${styles.container} ${scrolled ? styles.containerScrolled : ''}`;
  const logoTextClass = `${styles.logoText} ${scrolled ? styles.logoTextScrolled : ''}`;

  const navLinks = [
    { name: 'Services', id: 'services' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Timeline', id: 'timeline' },
    { name: 'Destinations', id: 'destinations' },
    { name: 'About', id: 'about' },
    { name: 'Blog', id: 'blog' },
    { name: 'FAQ', id: 'faq' }
  ];

  return (
    <>
      <nav className={navClass}>
        <div className={containerClass}>
          <Link to="/" className={styles.logoLink} onClick={(e) => { if (!isSubpage) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }}>
            <span className={logoTextClass}>L'AURA</span>
            <span className={styles.logoSub}>Bespoke Weddings</span>
          </Link>

          <ul className={styles.navLinks}>
            {navLinks.map((link) => (
              <li key={link.id} className={styles.navItem}>
                <a href={`#${link.id}`} onClick={(e) => handleNavClick(e, link.id)}>
                  {link.name}
                </a>
              </li>
            ))}
            <li className={styles.navItem}>
              <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className={styles.ctaButton}>
                Inquire
              </a>
            </li>
          </ul>

          <button
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className={styles.mobileMenu}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
            >
              <button
                className={styles.mobileMenuClose}
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={28} />
              </button>

              <ul className={styles.mobileNavLinks}>
                {navLinks.map((link) => (
                  <li key={link.id} className={styles.mobileNavItem}>
                    <a href={`#${link.id}`} onClick={(e) => handleNavClick(e, link.id)}>
                      {link.name}
                    </a>
                  </li>
                ))}
                <li className={styles.mobileNavItem} style={{ marginTop: '1.5rem' }}>
                  <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className={styles.ctaButton} style={{ display: 'inline-block', textAlign: 'center' }}>
                    Inquire Now
                  </a>
                </li>
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
