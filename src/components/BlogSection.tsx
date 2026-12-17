import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { CaretRightIcon } from './Icons';
import './BlogSection.css';

export function BlogSection() {
  const { content } = useLanguage();
  const { blog } = content;

  return (
    <section id="insights" className="blog" data-section="Blog Section">
      <div className="blog__container">
        <motion.div
          className="blog__heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="blog__heading-text">
            <h2 className="section-h2 blog__title">{blog.heading}</h2>
            <p className="section-subtitle blog__subtitle">{blog.subtitle}</p>
          </div>

          <a
            href={blog.ctaHref}
            target="_blank"
            rel="noreferrer"
            className="blog__read-more"
          >
            <span>{blog.ctaLabel}</span>
            <CaretRightIcon width={16} height={16} aria-hidden="true" />
          </a>
        </motion.div>

        <div className="blog__grid">
          {/* Featured tall left card */}
          <a href={blog.featured.href} className="blog__card blog__card--featured">
            <img
              src={blog.featured.image}
              alt={blog.featured.title}
              className="blog__card-img blog__card-img--labrador"
              width={588}
              height={560}
            />
            <div className="blog__card-overlay" />
            <div className="blog__card-content">
              <div className="blog__badges">
                <span className="blog__badge blog__badge--cat">{blog.featured.category}</span>
                <span className="blog__badge blog__badge--date">{blog.featured.date}</span>
              </div>
              <h5 className="blog__card-title">{blog.featured.title}</h5>
            </div>
          </a>

          {/* Stacked right cards */}
          <div className="blog__stack">
            {blog.secondary.map((post) => (
              <a key={post.title} href={post.href} className="blog__card blog__card--small">
                <img
                  src={post.image}
                  alt={post.title}
                  className="blog__card-img"
                  width={588}
                  height={268}
                />
                <div className="blog__card-overlay" />
                <div className="blog__card-content">
                  <div className="blog__badges">
                    <span className="blog__badge blog__badge--cat">{post.category}</span>
                    <span className="blog__badge blog__badge--date">{post.date}</span>
                  </div>
                  <h5 className="blog__card-title">{post.title}</h5>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
