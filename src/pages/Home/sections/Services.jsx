import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import SectionHeader from '../../../components/UI/SectionHeader';
import { servicesData } from '../../../data/mockData';
import styles from './Services.module.css';

export default function Services() {
  return (
    <section className={styles.servicesSection} id="services">
      <div className="container">
        <SectionHeader
          subtitle="Our Expertise"
          title="Bespoke Planning Services"
          description="We provide comprehensive and meticulous design, coordination, and styling services tailored to your unique celebrations."
        />

        <div className={styles.grid}>
          {servicesData.map((service, index) => {
            // Dynamically retrieve the Lucide icon by name
            const IconComponent = Icons[service.icon] || Icons.Sparkles;

            return (
              <motion.div
                key={service.id}
                className={styles.card}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className={styles.iconWrapper}>
                  <IconComponent size={28} strokeWidth={1.5} />
                </div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
