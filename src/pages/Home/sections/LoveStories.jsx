import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from '../../../components/UI/SectionHeader';
import { weddingsData } from '../../../data/mockData';
import styles from './LoveStories.module.css';

// Swiper CSS Modules
import 'swiper/css';
import 'swiper/css/pagination';

export default function LoveStories() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className={styles.section} id="testimonials">
      <div className="container">
        <SectionHeader
          subtitle="Client Love Notes"
          title="Love Stories"
          description="Read the genuine reviews of our beautiful couples, sharing their emotional planning and execution experiences."
        />

        <div className={styles.carouselContainer}>
          {/* Custom Navigation */}
          <button
            ref={prevRef}
            className={styles.prevButton}
            aria-label="Previous story"
          >
            <ChevronLeft size={32} strokeWidth={1.5} />
          </button>

          <button
            ref={nextRef}
            className={styles.nextButton}
            aria-label="Next story"
          >
            <ChevronRight size={32} strokeWidth={1.5} />
          </button>

          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            spaceBetween={50}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 8000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletClass: 'swiper-pagination-bullet',
              bulletActiveClass: 'swiper-pagination-bullet-active',
            }}
            onInit={(swiper) => {
              // Bind custom navigation refs to swiper parameters after initialization
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
              swiper.navigation.init();
              swiper.navigation.update();
            }}
            className={styles.swiperWrapper}
          >
            {weddingsData.map((wedding) => (
              <SwiperSlide key={wedding.id}>
                <div className={styles.slide}>
                  <span className={styles.quoteMark}>“</span>
                  <blockquote className={styles.quoteText}>
                    {wedding.testimonial.replace(/[“”""]/g, '')}
                  </blockquote>
                  <div className={styles.coupleMeta}>
                    <img
                      src={wedding.image}
                      alt={wedding.couple}
                      className={styles.portrait}
                      loading="lazy"
                    />
                    <div>
                      <h4 className={styles.coupleName}>{wedding.couple}</h4>
                      <p className={styles.weddingDate}>{wedding.date} — {wedding.location}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
