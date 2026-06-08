import { motion } from 'framer-motion';
import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className="container">
        <div className={styles.grid}>
          {/* Left Side: Frame Portrait */}
          <motion.div
            className={styles.imageContainer}
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.imageFrame}>
              <img
                src="/images/about_founder.png"
                alt="Aurelia Vance, Founder of L'Aura Wedding Agency"
                className={styles.image}
                loading="lazy"
              />
              <div className={styles.imageBadge}>
                <div className={styles.badgeTitle}>Aurelia Vance</div>
                <div className={styles.badgeSub}>Founder & Director</div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Editorial Text */}
          <motion.div
            className={styles.content}
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className={styles.preTitle}>Our Philosophy</span>
            <h2 className={styles.title}>Designing Legacies of Love</h2>
            <blockquote className={styles.quote}>
              “We do not merely coordinate elements; we choreograph emotion, crafting spaces where memories take breath.”
            </blockquote>
            <p className={styles.text}>
              Founded in 2014 by former haute couture designer Aurelia Vance, L'Aura was born from a desire to bring theatrical elegance and editorial refinement to the wedding industry. Our work is characterized by quiet luxury, high-fidelity spatial details, and a seamless flow of event hospitality.
            </p>
            <p className={styles.text}>
              With offices in Gurugram, Jaipur, and Bali, our multinational team of architects, designers, and logisticians coordinate only a select few celebrations each year to ensure uncompromising focus.
            </p>

            {/* Design Pillars */}
            <div className={styles.pillars}>
              <div>
                <h4 className={styles.pillarTitle}>Visual Architecture</h4>
                <p className={styles.pillarDesc}>
                  We design from scratch, constructing custom spatial drawings, floral concepts, and moodboards unique to you.
                </p>
              </div>
              <div>
                <h4 className={styles.pillarTitle}>Elite Curation</h4>
                <p className={styles.pillarDesc}>
                  We partner exclusively with world-class fine-art photographers, Michelin-level culinary teams, and luxury artisans.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
