import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import SectionHeader from '../../../components/UI/SectionHeader';
import { faqData } from '../../../data/mockData';
import styles from './FAQ.module.css';

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className={styles.section} id="faq">
      <div className="container">
        <SectionHeader
          subtitle="Frequently Asked"
          title="Common Inquiries"
          description="Find answers to essential questions regarding our boutique services, planning timelines, and destination logistics."
        />

        <div className={styles.faqContainer}>
          {faqData.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={faq.id}
                className={`${styles.faqItem} ${isActive ? styles.faqItemActive : ''}`}
              >
                <button
                  className={styles.header}
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isActive}
                >
                  <h3 className={styles.question}>{faq.question}</h3>
                  <Plus
                    className={`${styles.icon} ${isActive ? styles.iconRotated : ''}`}
                    size={20}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      className={styles.contentWrapper}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className={styles.content}>
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
