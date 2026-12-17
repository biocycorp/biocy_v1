import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import './TestimonialsSection.css';

export function TestimonialsSection() {
  const { content } = useLanguage();
  const { credibility } = content;

  return (
    <section id="equipo" className="testimonials" data-section="Testimonials Section">
      <div className="testimonials__container">
        <motion.div
          className="testimonials__heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="testimonials__stamp" aria-label={`${credibility.badgeTop} — ${credibility.badgeBottom}`}>
            <span className="testimonials__stamp-line" aria-hidden="true" />
            <span className="testimonials__stamp-year">EST. 2019</span>
            <span className="testimonials__stamp-sep" aria-hidden="true">|</span>
            <span className="testimonials__stamp-meta">{credibility.badgeBottom}</span>
            <span className="testimonials__stamp-line" aria-hidden="true" />
          </div>

          <h2 className="section-h2 testimonials__title">
            {credibility.headingPrefix}
            <span className="text-accent">{credibility.headingAccent}</span>
          </h2>
          <p className="section-subtitle testimonials__subtitle">{credibility.subtitle}</p>
        </motion.div>

        <div className="testimonials__grid">
          {credibility.cards.map((item, idx) => (
            <motion.article
              key={item.tag}
              className="testimonials__card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="testimonials__card-top">
                <div className="testimonials__card-img-wrap">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="testimonials__card-img"
                    style={{ objectFit: item.imageFit, objectPosition: item.objectPosition }}
                    width={384}
                    height={240}
                  />
                  <span className="testimonials__card-tag">{item.tag}</span>
                </div>
                <div className="testimonials__card-quote-wrap">
                  <p className="testimonials__card-quote">{item.quote}</p>
                </div>
              </div>
              <div className="testimonials__card-bottom">
                <p className="testimonials__card-name">
                  <strong>{item.name}</strong>
                </p>
                <p className="testimonials__card-role">{item.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
