import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import SectionHeader from '../../../components/UI/SectionHeader';
import styles from './Contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    weddingDate: '',
    budget: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API request
    setTimeout(() => {
      setSubmitted(true);
    }, 400);
  };

  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <SectionHeader
          subtitle="Consultation Intake"
          title="Inquire With Us"
          description="Let us know your celebration plans. Fill out the fields below, and our concierge division will reach out within 24 hours."
        />

        <div className={styles.formWrapper}>
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className={styles.introText}>
                  Please complete our private questionnaire. To maintain our high standards of execution, L'Aura accepts a limited number of commissions each calendar year.
                </p>

                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className={styles.row}>
                    <div className={styles.group}>
                      <span className={styles.label}>Full Name *</span>
                      <input
                        type="text"
                        name="name"
                        required
                        className={styles.input}
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Charlotte Rose"
                      />
                    </div>
                    <div className={styles.group}>
                      <span className={styles.label}>Email Address *</span>
                      <input
                        type="email"
                        name="email"
                        required
                        className={styles.input}
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. charlotte@example.com"
                      />
                    </div>
                  </div>

                  <div className={styles.row}>
                    <div className={styles.group}>
                      <span className={styles.label}>Phone Number *</span>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className={styles.input}
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +1 (555) 019-2834"
                      />
                    </div>
                    <div className={styles.group}>
                      <span className={styles.label}>Wedding Date</span>
                      <input
                        type="date"
                        name="weddingDate"
                        className={styles.input}
                        value={formData.weddingDate}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className={styles.group}>
                    <span className={styles.label}>Estimated Budget *</span>
                    <select
                      name="budget"
                      required
                      className={styles.select}
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option value="" disabled>Select your budget range</option>
                      <option value="50k-100k">$50,000 — $100,000</option>
                      <option value="100k-250k">$100,000 — $250,000</option>
                      <option value="250k-500k">$250,000 — $500,000</option>
                      <option value="500k+">$500,000+ (Ultra Luxury Portfolio)</option>
                    </select>
                  </div>

                  <div className={styles.group}>
                    <span className={styles.label}>Share Your Vision *</span>
                    <textarea
                      name="message"
                      required
                      className={styles.textarea}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your theme, desired locations, or any specific details..."
                    />
                  </div>

                  <button type="submit" className={styles.button}>
                    Submit Inquiry
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                className={styles.successContainer}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
              >
                <CheckCircle className={styles.successIcon} size={64} strokeWidth={1} />
                <h3 className={styles.successTitle}>Thank You</h3>
                <p className={styles.successText}>
                  Your private questionnaire has been successfully dispatched. A senior planning partner will contact you directly to schedule our initial video consultation.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
