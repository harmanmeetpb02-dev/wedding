import { motion } from 'framer-motion';
import styles from './Hero.module.css';

export default function Hero() {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.backgroundContainer}>
        <img
          src="/images/hero_bg.png"
          alt="Luxury wedding ceremony cinematic backdrop"
          className={styles.backgroundImage}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.content}>
        <motion.span
          className={styles.preTitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          L'Aura Wedding Agency
        </motion.span>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Crafting Unforgettable<br />Wedding Experiences
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          We orchestrate bespoke, high-end celebrations for discerning couples worldwide. From historical castles to private coastlines, we design your moments with absolute perfection.
        </motion.p>

        <motion.div
          className={styles.btnContainer}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <button
            onClick={() => handleScroll('contact')}
            className={styles.primaryBtn}
          >
            Plan Your Wedding
          </button>
          <button
            onClick={() => handleScroll('portfolio')}
            className={styles.secondaryBtn}
          >
            View Portfolio
          </button>
        </motion.div>
      </div>
    </section>
  );
}
