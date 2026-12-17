import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { QuoteIcon } from './Icons';
import './ProofSection.css';

export function ProofSection() {
  const { content } = useLanguage();
  const { proof, brand } = content;
  const { mission } = proof;

  return (
    <section id="mision" className="proof" data-section="Proof Section">
      <div className="proof__container">
        <motion.div
          className="proof__heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="keycap-pill">
            <img src={brand.logoBlack} alt="Isotipo BIOCY" width={44} height={44} />
          </div>

          <h2 className="section-h2 proof__title">
            {proof.headingPrefix}
            <span className="text-accent">{proof.headingAccent}</span>
            {proof.headingSuffix}
          </h2>

          <ul className="proof__disciplines" aria-label={proof.disciplinesAria}>
            {proof.disciplines.map((disc, idx) => (
              <li key={disc} className="proof__discipline-item">
                <span className="proof__discipline-index" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="proof__discipline-name">{disc}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="proof__testimonial"
          initial={{ opacity: 0, y: 36, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="proof__testimonial-img-wrap">
            <img
              src={mission.image}
              alt={mission.imageAlt}
              className="proof__testimonial-img"
              width={558}
              height={680}
            />
          </div>

          <div className="proof__testimonial-content">
            <div className="proof__testimonial-top">
              <span className="eyebrow-pill eyebrow-pill--accent">{mission.badge}</span>
              <QuoteIcon width={32} height={32} className="proof__quote-icon" aria-hidden="true" />
            </div>

            <h4 className="proof__testimonial-quote">{mission.quote}</h4>

            <div className="proof__testimonial-author">
              <span className="proof__testimonial-avatar">
                <img src={brand.logoBlack} alt="BIOCY" width={20} height={20} />
              </span>
              <p className="proof__testimonial-name">{mission.author}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
