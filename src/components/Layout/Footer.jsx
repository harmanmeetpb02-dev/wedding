import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, MapPin, Phone, Compass } from 'lucide-react';
import styles from './Footer.module.css';

function InstagramIcon({ size = 20, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 20, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Newsletter Section */}
        <div className={styles.newsletter}>
          <h3 className={styles.newsletterTitle}>Join the World of L'Aura</h3>
          <p className={styles.newsletterText}>
            Subscribe to receive exclusive destination guides, design trend updates, and curated bridal inspirations.
          </p>
          <form className={styles.newsletterForm} onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Your email address"
              className={styles.newsletterInput}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className={styles.newsletterButton}>
              {subscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </form>
        </div>

        {/* Links Grid */}
        <div className={styles.grid}>
          {/* Brand Info */}
          <div className={styles.brandCol}>
            <Link to="/" className={styles.logoLink} onClick={(e) => { if (location.pathname === '/') { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }}>
              <span className={styles.logoText}>L'AURA</span>
              <span className={styles.logoSub}>Bespoke Weddings</span>
            </Link>
            <p className={styles.brandDesc}>
              A luxury wedding planning and design agency crafting high-end, emotionally resonant celebrations. We design experiences that remain unforgettable.
            </p>
            <div className={styles.socialList}>
              <a href="#" className={styles.socialLink} aria-label="Instagram"><InstagramIcon size={20} /></a>
              <a href="#" className={styles.socialLink} aria-label="Pinterest"><Compass size={20} /></a>
              <a href="#" className={styles.socialLink} aria-label="Facebook"><FacebookIcon size={20} /></a>
              <a href="#" className={styles.socialLink} aria-label="Mail"><Mail size={20} /></a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className={styles.colTitle}>Navigation</h4>
            <ul className={styles.linksList}>
              <li><a href="#services" onClick={(e) => handleNavClick(e, 'services')}>Our Services</a></li>
              <li><a href="#portfolio" onClick={(e) => handleNavClick(e, 'portfolio')}>Featured Weddings</a></li>
              <li><a href="#timeline" onClick={(e) => handleNavClick(e, 'timeline')}>Our Process</a></li>
              <li><a href="#destinations" onClick={(e) => handleNavClick(e, 'destinations')}>Destinations</a></li>
              <li><a href="#about" onClick={(e) => handleNavClick(e, 'about')}>About the Agency</a></li>
              <li><a href="#blog" onClick={(e) => handleNavClick(e, 'blog')}>Editorial Blog</a></li>
              <li><a href="#faq" onClick={(e) => handleNavClick(e, 'faq')}>FAQs</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className={styles.colTitle}>Inquiries</h4>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <MapPin className={styles.contactIcon} size={18} />
                <div className={styles.contactText}>
                  <strong>Headquarters</strong><br />
                  Level 5, DLF Phase 2, Gurugram, India
                </div>
              </li>
              <li className={styles.contactItem}>
                <MapPin className={styles.contactIcon} size={18} />
                <div className={styles.contactText}>
                  <strong>Regional Offices</strong><br />
                  Jaipur (Palace Division) & Bali (Beach Division)
                </div>
              </li>
              <li className={styles.contactItem}>
                <Phone className={styles.contactIcon} size={18} />
                <div className={styles.contactText}>
                  <strong>Concierge Phone</strong><br />
                  +91 (141) 489-0123 / +62 361 978 456
                </div>
              </li>
              <li className={styles.contactItem}>
                <Mail className={styles.contactIcon} size={18} />
                <div className={styles.contactText}>
                  <strong>General & Press</strong><br />
                  concierge@lauraweddings.com
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} L'Aura Wedding Agency. All Rights Reserved.</p>
          <div className={styles.bottomLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
