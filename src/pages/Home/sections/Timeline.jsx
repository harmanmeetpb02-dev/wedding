import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionHeader from '../../../components/UI/SectionHeader';
import styles from './Timeline.module.css';

const timelineSteps = [
  {
    num: '01',
    name: 'Consultation',
    timeframe: 'Month 1',
    desc: 'Our journey begins with a private consultation where we align on your core vision. We analyze your style preferences, formulate a preliminary budget, and explore potential locations to establish the planning framework.',
    deliverables: [
      'Visual Moodboard & Aesthetics',
      'Structural Budget Framework',
      'Venue Recommendation List',
      'Planning Timeline Blueprint'
    ]
  },
  {
    num: '02',
    name: 'Concept Creation',
    timeframe: 'Month 2',
    desc: 'We map your aesthetic preferences onto custom wedding designs. Our design studio constructs digital color palettes, texture maps, lighting blueprints, and tabletop proposals to establish a cohesive visual language.',
    deliverables: [
      'Digital Styling Moodboard',
      'Lighting & Palette Renders',
      'Custom Tabletop Blueprints',
      'Floral Concept Mapping'
    ]
  },
  {
    num: '03',
    name: 'Venue Selection',
    timeframe: 'Months 2–3',
    desc: 'Matching your design concept with a breathtaking canvas. We conduct site inspections, review spatial load-outs, secure legal contracts, and coordinate all load-in permissions with local property managers.',
    deliverables: [
      'Curated Site Inspections',
      'Contract Negotiations',
      'Spatial Capacity Overviews',
      'Vendor Access Auditing'
    ]
  },
  {
    num: '04',
    name: 'Design Planning',
    timeframe: 'Months 4–6',
    desc: 'This phase is about material refinement. We arrange in-person previews where we test linen textures, analyze table centerpiece mock-ups, review custom invitations, and finalize stage and dance floor specifications.',
    deliverables: [
      'In-person Table Mockups',
      'Floral Prototype Reviews',
      'Stationery & Paper Design',
      'Stage Production Blueprints'
    ]
  },
  {
    num: '05',
    name: 'Vendor Coordination',
    timeframe: 'Months 7–8',
    desc: 'We align the wedding elite. Our team matches you with award-class photographers, coordinates private menu tastings, directs entertainer profiles, and synchronizes sound and safety personnel.',
    deliverables: [
      'Elite Photography Matching',
      'Private Culinary Tastings',
      'Master Technical Rundown',
      'Vendor Contract Briefings'
    ]
  },
  {
    num: '06',
    name: 'Wedding Day Execution',
    timeframe: 'The Celebration',
    desc: 'Ultimate tranquility. Our full operations team coordinates the setup, manages vendor execution, directs guest flows, and runs the master timeline minute by minute so you remain entirely in the moment.',
    deliverables: [
      'Full Day-of Setup Auditing',
      'Vendor Dispatch Management',
      'Minute-by-minute Production',
      'Guest Concierge Supervision'
    ]
  }
];

export default function Timeline() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStep = timelineSteps[activeIndex];

  // Calculate percentage for progress line
  const progressHeight = ((activeIndex) / (timelineSteps.length - 1)) * 100;

  return (
    <section className={styles.section} id="timeline">
      <div className="container">
        <SectionHeader
          subtitle="How We Work"
          title="The Planning Journey"
          description="A meticulous and transparent multi-stage coordination framework designed to translate your dream into a flawless reality."
        />

        <div className={styles.timelineContainer}>
          {/* Timeline navigation */}
          <div className={styles.stepsList}>
            <div className={styles.verticalLine} />
            <div
              className={styles.activeProgressLine}
              style={{
                top: `${(activeIndex / timelineSteps.length) * 100}%`,
                height: `${100 / timelineSteps.length}%`
              }}
            />
            {timelineSteps.map((step, index) => (
              <button
                key={step.num}
                onClick={() => setActiveIndex(index)}
                className={`${styles.stepButton} ${activeIndex === index ? styles.stepButtonActive : ''}`}
                aria-expanded={activeIndex === index}
              >
                <span className={styles.stepNum}>{step.num}</span>
                <span className={styles.stepBtnName}>{step.name}</span>
              </button>
            ))}
          </div>

          {/* Details Card display */}
          <div className={styles.detailCard}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.num}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className={styles.detailHeader}>
                  <h3 className={styles.detailTitle}>{activeStep.name}</h3>
                  <span className={styles.detailTimeframe}>{activeStep.timeframe}</span>
                </div>
                <p className={styles.detailDesc}>{activeStep.desc}</p>

                <h4 className={styles.checklistTitle}>Key Deliverables</h4>
                <ul className={styles.checklist}>
                  {activeStep.deliverables.map((item, i) => (
                    <li key={i} className={styles.checkItem}>
                      <Check className={styles.checkIcon} size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
