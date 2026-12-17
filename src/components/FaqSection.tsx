import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { PlusIcon } from './Icons';
import './FaqSection.css';

export function FaqSection() {
  const { content } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { faq } = content;

  return (
    <section id="faq" className="faq" data-section="FAQ Section">
      <div className="faq__container">
        <motion.div
          className="faq__heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="section-h2 faq__title">
            {faq.headingPrefix}
            <span className="text-accent">{faq.headingAccent}</span>
          </h2>
          <p className="section-subtitle faq__subtitle">{faq.subtitle}</p>
        </motion.div>

        <div className="faq__wrapper">
          <div className="faq__list-card">
            {faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq__trigger"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="faq__question">{item.q}</span>
                    <PlusIcon
                      width={20}
                      height={20}
                      className={`faq__icon ${isOpen ? 'is-open' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq__answer-wrap"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="faq__answer-inner">
                          <p className="faq__answer">{item.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="faq__image-card">
            <img
              src={faq.sideImage}
              alt={faq.sideImageAlt}
              className="faq__image"
              width={582}
              height={667}
            />
            <span className="eyebrow-pill eyebrow-pill--accent faq__badge">{faq.badgeText}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
