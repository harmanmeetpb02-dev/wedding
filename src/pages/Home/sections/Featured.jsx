import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../../../components/UI/SectionHeader';
import { weddingsData } from '../../../data/mockData';
import styles from './Featured.module.css';

export default function Featured() {
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  const categories = ['All', 'Beach', 'Palace', 'Garden'];

  const filteredWeddings = filter === 'All'
    ? weddingsData
    : weddingsData.filter(wedding => wedding.category === filter);

  return (
    <section className={styles.section} id="portfolio">
      <div className="container">
        <SectionHeader
          subtitle="Selected Works"
          title="Featured Weddings"
          description="A showcase of exquisite love stories and bespoke visual masterpieces crafted in elite destinations around the globe."
        />

        {/* Categories Filter */}
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`${styles.filterBtn} ${filter === cat ? styles.filterBtnActive : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-Style Responsive Grid */}
        <motion.div className={styles.grid} layout>
          <AnimatePresence mode="popLayout">
            {filteredWeddings.map((wedding) => (
              <motion.div
                key={wedding.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className={styles.card}
                onClick={() => navigate(`/portfolio/${wedding.id}`)}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={wedding.image}
                    alt={wedding.title}
                    className={styles.image}
                    loading="lazy"
                  />
                  <div className={styles.overlay}>
                    <span className={styles.category}>{wedding.category} Collection</span>
                    <h3 className={styles.couple}>{wedding.couple}</h3>
                    <p className={styles.location}>{wedding.location}</p>
                    <span className={styles.readBtn}>
                      Read Story <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
