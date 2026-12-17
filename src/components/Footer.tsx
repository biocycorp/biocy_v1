import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { InstagramIcon, ThreadsIcon } from './Icons';
import './Footer.css';

export function Footer() {
  const { content } = useLanguage();
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.85], [0.93, 1]);
  const y = useTransform(scrollYProgress, [0, 0.85], [36, 0]);

  const { brand, footer } = content;

  return (
    <footer id="contacto" ref={footerRef} className="footer" data-section="Footer">
      <motion.div className="footer__outer" style={{ scale, y }}>
        <div className="footer__card">
          <div className="footer__container">
            <div className="footer__grid">
              <div className="footer__col footer__col--brand">
                <h5 className="footer__tagline-title">{brand.taglineTitle}</h5>
                <p className="footer__tagline-body">{brand.taglineBody}</p>
              </div>

              <div className="footer__col footer__col--spacer" aria-hidden="true" />

              <div className="footer__col">
                <p className="footer__col-heading">
                  <strong>{footer.companyHeading}</strong>
                </p>
                {footer.companyLinks.map((link) => (
                  <a key={link.href + link.label} href={link.href} className="footer__link">
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="footer__col">
                <p className="footer__col-heading">
                  <strong>{footer.preorderHeading}</strong>
                </p>
                {footer.legalLinks.map((link) => (
                  <a key={link.label} href={link.href} className="footer__link">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="footer__contact">
              <p className="footer__handle">
                {brand.handle} · {brand.country}
              </p>
              <div className="footer__socials">
                <a
                  href={footer.socials[0].href}
                  target="_blank"
                  rel="noreferrer"
                  className="footer__social-link"
                  aria-label="Instagram @biocy_corp"
                >
                  <InstagramIcon width={24} height={24} />
                </a>
                <a
                  href={footer.socials[1].href}
                  target="_blank"
                  rel="noreferrer"
                  className="footer__social-link"
                  aria-label="Threads @biocy_corp"
                >
                  <ThreadsIcon width={24} height={24} />
                </a>
              </div>
            </div>
          </div>

          <div className="footer__wordmark" aria-hidden="true">
            <svg
              className="footer__wordmark-svg"
              viewBox="0 0 1200 232"
              preserveAspectRatio="xMidYMid meet"
              role="presentation"
            >
              <defs>
                <linearGradient id="biocy-footer-fade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="8%" stopColor="#FFFFFF" stopOpacity="0.94" />
                  <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
                </linearGradient>
              </defs>
              <text
                x="600"
                y="208"
                textAnchor="middle"
                className="footer__wordmark-text"
                fill="url(#biocy-footer-fade)"
              >
                {brand.name}
              </text>
            </svg>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
