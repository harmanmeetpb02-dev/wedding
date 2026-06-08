import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ZoomIn, Calendar, MapPin, Users, Coins } from 'lucide-react';
import { weddingsData } from '../../data/mockData';
import Lightbox from '../../components/Lightbox/Lightbox';
import styles from './WeddingDetail.module.css';

export default function WeddingDetail() {
  const { id } = useParams();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Locate the specific wedding
  const wedding = weddingsData.find(w => w.id === parseInt(id, 10));

  if (!wedding) {
    return (
      <div className={styles.errorContainer}>
        <h2 className={styles.errorTitle}>Case Study Not Found</h2>
        <p className={styles.errorText}>The wedding collection you are trying to view does not exist in our portfolio database.</p>
        <Link to="/" className={styles.backBtn}>Return Home</Link>
      </div>
    );
  }

  const allImages = [wedding.image, ...wedding.detailImages];

  const handleOpenLightbox = (index) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div style={{ paddingTop: '80px' }}> {/* Push down below fixed navbar */}
      {/* Cinematic Hero */}
      <div className={styles.hero}>
        <img
          src={wedding.image}
          alt={wedding.title}
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <motion.h1
            className={styles.couple}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {wedding.couple}
          </motion.h1>
          <motion.p
            className={styles.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {wedding.title}
          </motion.p>
        </div>
      </div>

      {/* Metadata Overview Bar */}
      <div className={styles.metaBar}>
        <div className={styles.metaGrid}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}><Calendar size={14} style={{ marginBottom: '-2px', marginRight: '4px', color: 'var(--color-gold)' }} /> Date</span>
            <span className={styles.metaValue}>{wedding.date}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}><MapPin size={14} style={{ marginBottom: '-2px', marginRight: '4px', color: 'var(--color-gold)' }} /> Location</span>
            <span className={styles.metaValue}>{wedding.location.split(',')[0]}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}><Users size={14} style={{ marginBottom: '-2px', marginRight: '4px', color: 'var(--color-gold)' }} /> Guest Count</span>
            <span className={styles.metaValue}>{wedding.guestCount} Guests</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}><Coins size={14} style={{ marginBottom: '-2px', marginRight: '4px', color: 'var(--color-gold)' }} /> Estimate Budget</span>
            <span className={styles.metaValue}>{wedding.budget}</span>
          </div>
        </div>
      </div>

      {/* Detailed Narrative */}
      <section className={styles.narrative}>
        <div className={styles.narrativeGrid}>
          <div>
            <h2 className={styles.storyTitle}>The Design Narrative</h2>
            <p className={styles.storyText}>{wedding.overview}</p>
            <p className={styles.storyText}>
              Every element, from the hand-painted linen card menus to the scale of the entrance arches, was selected to coordinate a sense of heritage and high-fidelity texture. The lighting designs were balanced in warm temperatures, shifting from standard day glow into candlelight as the evening progressed, matching the natural landscape.
            </p>
          </div>

          <div className={styles.testimonialBox}>
            <span className={styles.quoteMark}>“</span>
            <p className={styles.quoteText}>{wedding.testimonial.replace(/[“”""]/g, '')}</p>
            <p className={styles.quoteAuthor}>{wedding.couple}</p>
          </div>
        </div>
      </section>

      {/* Case Gallery Grid */}
      <section className={styles.gallery}>
        <h2 className={styles.galleryTitle}>Visual Highlights</h2>
        <div className={styles.galleryGrid}>
          {allImages.map((imgUrl, idx) => (
            <motion.div
              key={idx}
              className={styles.galleryCard}
              onClick={() => handleOpenLightbox(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <img
                src={imgUrl}
                alt={`${wedding.couple} wedding detail ${idx + 1}`}
                className={styles.galleryImage}
                loading="lazy"
              />
              <div className={styles.galleryOverlay}>
                <div className={styles.zoomIcon}>
                  <ZoomIn size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Navigation Return Button */}
      <div className={styles.backRow}>
        <Link to="/" state={{ scrollTo: 'portfolio' }} className={styles.backBtn}>
          Back to Portfolio
        </Link>
      </div>

      {/* Lightbox Viewer */}
      {lightboxOpen && (
        <Lightbox
          images={allImages}
          initialIndex={activeIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  );
}
