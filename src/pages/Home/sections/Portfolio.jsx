import { useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import SectionHeader from '../../../components/UI/SectionHeader';
import Lightbox from '../../../components/Lightbox/Lightbox';
import styles from './Portfolio.module.css';

const portfolioImages = [
  '/images/elena_marcus_main.png',
  '/images/sophia_dev_det3.png',
  '/images/sophia_dev_main.png',
  '/images/sophia_dev_det1.png',
  '/images/aanya_kabir_det2.png',
  '/images/about_founder.png'
];

export default function Portfolio() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openLightbox = (index) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  const gridClasses = [
    styles.item1,
    styles.item2,
    styles.item3,
    styles.item4,
    styles.item5,
    styles.item6
  ];

  return (
    <section className={styles.section} id="portfolio-showcase">
      <div className="container">
        <SectionHeader
          subtitle="Aesthetic Details"
          title="Portfolio Showcase"
          description="A curation of fine-art details, bespoke arrangements, and romantic snapshots representing the visual standard of L'Aura."
        />

        <div className={styles.grid}>
          {portfolioImages.map((image, index) => (
            <motion.div
              key={index}
              className={`${styles.item} ${gridClasses[index] || ''}`}
              onClick={() => openLightbox(index)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <img
                src={image}
                alt={`Wedding Detail ${index + 1}`}
                className={styles.image}
                loading="lazy"
              />
              <div className={styles.hoverOverlay}>
                <div className={styles.zoomIcon}>
                  <ZoomIn size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox
          images={portfolioImages}
          initialIndex={activeIndex}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </section>
  );
}
