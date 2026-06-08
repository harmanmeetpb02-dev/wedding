import { motion } from 'framer-motion';
import SectionHeader from '../../../components/UI/SectionHeader';
import { destinationsData } from '../../../data/mockData';
import styles from './Destinations.module.css';

export default function Destinations() {
  return (
    <section className={styles.section} id="destinations">
      <div className="container">
        <SectionHeader
          subtitle="Celebrations Worldwide"
          title="Signature Destinations"
          description="We orchestrate luxury weddings in the world’s most breathtaking locations, bridging local heritage with high-end hospitality."
        />

        <div className={styles.grid}>
          {destinationsData.map((dest, index) => (
            <motion.div
              key={dest.id}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className={styles.image}
                loading="lazy"
              />
              <div className={styles.overlay}>
                <h3 className={styles.name}>{dest.name}</h3>
                <span className={styles.country}>{dest.country}</span>
                <p className={styles.desc}>{dest.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
