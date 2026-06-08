import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../../../components/UI/SectionHeader';
import { blogData } from '../../../data/mockData';
import styles from './Blog.module.css';

export default function Blog() {
  const navigate = useNavigate();

  return (
    <section className={styles.section} id="blog">
      <div className="container">
        <SectionHeader
          subtitle="Editorial Notes"
          title="The Agency Journal"
          description="Explore our curated planning journals, local trends, venue insights, and aesthetic recommendations."
        />

        <div className={styles.grid}>
          {blogData.map((article, index) => (
            <motion.div
              key={article.id}
              className={styles.card}
              onClick={() => navigate(`/blog/${article.id}`)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={article.image}
                  alt={article.title}
                  className={styles.image}
                  loading="lazy"
                />
              </div>

              <div className={styles.cardBody}>
                <div className={styles.meta}>
                  <span className={styles.category}>{article.category}</span>
                  <span className={styles.readTime}>{article.readTime}</span>
                </div>
                <h3 className={styles.title}>{article.title}</h3>
                <p className={styles.excerpt}>{article.excerpt}</p>
                <span className={styles.link}>
                  Read Article <ArrowRight size={14} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
