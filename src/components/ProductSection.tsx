import { motion } from 'framer-motion';
import { type PreorderProductId } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRightIcon } from './Icons';
import './ProductSection.css';

interface ProductSectionProps {
  onOpenPreorder: (product: PreorderProductId) => void;
}

export function ProductSection({ onOpenPreorder }: ProductSectionProps) {
  const { content } = useLanguage();

  return (
    <section id="productos" className="products" data-section="Product Section">
      <div className="products__container">
        {content.products.map((product) => {
          const isRight = product.imagePosition === 'right';
          return (
            <div
              key={product.id}
              id={product.id}
              className={`products__row ${isRight ? 'products__row--reverse' : ''}`}
            >
              <motion.div
                className={`products__img-wrap ${product.imageFit === 'contain' ? 'products__img-wrap--contain' : ''}`}
                initial={{ opacity: 0, x: isRight ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  className={`products__img ${product.imageFit === 'contain' ? 'products__img--contain' : ''}`}
                  style={{ objectPosition: product.objectPosition }}
                  width={569}
                  height={560}
                />
              </motion.div>

              <motion.div
                className="products__info"
                initial={{ opacity: 0, x: isRight ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="eyebrow-pill eyebrow-pill--soft">{product.eyebrow}</span>
                <h3 className="products__title">{product.title}</h3>
                <div className="products__copy">
                  {product.paragraphs.map((p, idx) => (
                    <p key={idx} className="section-subtitle">
                      {p}
                    </p>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPreorder(product.id)}
                  className="cta-pill cta-pill--primary"
                >
                  <span className="cta-pill__arrow-left" aria-hidden="true">
                    <ArrowRightIcon width={14} height={14} />
                  </span>
                  <span>{product.ctaLabel}</span>
                  <span className="cta-pill__arrow-right" aria-hidden="true">
                    <ArrowRightIcon width={14} height={14} />
                  </span>
                </button>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
