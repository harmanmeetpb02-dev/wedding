import { motion } from 'framer-motion';

export default function SectionHeader({ subtitle, title, description, dark = false }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '4rem', padding: '0 1rem' }}>
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          style={{
            fontFamily: 'var(--font-serif)',
            color: 'var(--color-gold)',
            fontStyle: 'italic',
            fontSize: '1.2rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
            display: 'block'
          }}
        >
          {subtitle}
        </motion.span>
      )}
      
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, delay: 0.1 }}
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'var(--h2-size)',
          color: dark ? 'var(--color-ivory)' : 'var(--color-charcoal)',
          letterSpacing: '-0.01em',
          fontWeight: '400',
          position: 'relative',
          display: 'inline-block',
          paddingBottom: '1.5rem',
          lineHeight: '1.2'
        }}
      >
        {title}
        <span
          style={{
            position: 'absolute',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '50px',
            height: '1px',
            backgroundColor: 'var(--color-gold)'
          }}
        />
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontSize: 'var(--body-large)',
            color: dark ? 'rgba(253, 248, 243, 0.7)' : 'var(--color-charcoal-light)',
            fontWeight: '300',
            maxWidth: '650px',
            margin: '1.5rem auto 0 auto',
            lineHeight: '1.8'
          }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
