import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { blogData } from '../../data/mockData';
import styles from './BlogDetail.module.css';

export default function BlogDetail() {
  const { id } = useParams();

  const post = blogData.find(p => p.id === parseInt(id, 10));

  if (!post) {
    return (
      <div className={styles.errorContainer}>
        <h2 className={styles.errorTitle}>Article Not Found</h2>
        <p className={styles.errorText}>The journal entry you are trying to view does not exist in our system database.</p>
        <Link to="/" className={styles.backBtn}>Return Home</Link>
      </div>
    );
  }

  // Dynamic formatter for simulated Markdown content block
  const renderContentBlocks = (contentText) => {
    return contentText.trim().split('\n\n').map((block, index) => {
      const cleanBlock = block.trim();
      if (cleanBlock.startsWith('###')) {
        // Strip out indicators and render a sub-heading
        const subText = cleanBlock.replace(/^[#\s]+/, '');
        return (
          <h3 key={index} className={styles.subHeading}>
            {subText}
          </h3>
        );
      }
      return (
        <p key={index} className={styles.paragraph}>
          {cleanBlock}
        </p>
      );
    });
  };

  return (
    <div style={{ paddingTop: '80px' }}> {/* Offset fixed navbar */}
      <article className={styles.articleContainer}>
        {/* Editorial Header */}
        <div className={styles.header}>
          <motion.span
            className={styles.category}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {post.category}
          </motion.span>
          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {post.title}
          </motion.h1>
          <motion.div
            className={styles.meta}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={14} style={{ color: 'var(--color-gold)' }} />
              {post.date}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={14} style={{ color: 'var(--color-gold)' }} />
              {post.readTime}
            </span>
          </motion.div>
        </div>

        {/* Large Cover Image */}
        <motion.div
          className={styles.imageWrapper}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <img
            src={post.image}
            alt={post.title}
            className={styles.coverImage}
          />
        </motion.div>

        {/* Formatted Content Body */}
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {renderContentBlocks(post.content)}
        </motion.div>

        {/* Return Button */}
        <div className={styles.backRow}>
          <Link to="/" state={{ scrollTo: 'blog' }} className={styles.backBtn}>
            Back to Journal
          </Link>
        </div>
      </article>
    </div>
  );
}
