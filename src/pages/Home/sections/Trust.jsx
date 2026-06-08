import { motion } from 'framer-motion';
import { trustStats } from '../../../data/mockData';
import styles from './Trust.module.css';

export default function Trust() {
  return (
    <section className={styles.trustSection} id="trust">
      <div className={styles.grid}>
        {trustStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className={styles.statItem}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statLabel}>{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
