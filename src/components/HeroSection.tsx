import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { type PreorderProductId } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRightIcon } from './Icons';
import './HeroSection.css';

interface HeroSectionProps {
  onOpenPreorder: (product?: PreorderProductId) => void;
}

export function HeroSection({ onOpenPreorder }: HeroSectionProps) {
  const { content } = useLanguage();
  const [activeFeature, setActiveFeature] = useState(content.hero.defaultActiveFeature);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollY } = useScroll();
  const productY = useTransform(scrollY, (v) => v * 0.12);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % content.hero.features.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [content.hero.features.length]);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    video.defaultMuted = true;
    video.muted = true;
    video.loop = true;

    const tryPlay = () => {
      video.muted = true;
      video.play().catch(() => {});
    };

    tryPlay();
    video.addEventListener('canplay', tryPlay);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);
    return () => {
      video.removeEventListener('canplay', tryPlay);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="inicio" ref={sectionRef} className="hero" data-section="Hero Section">
      <div className="hero__card">
        <motion.div className="hero__bg-media" style={{ y: productY }}>
          <video
            ref={videoRef}
            className="hero__bg-img"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster={content.hero.heroPoster}
            aria-label={content.hero.heroAlt}
            disablePictureInPicture
            disableRemotePlayback
          >
            <source src={content.hero.heroVideoWebm} type="video/webm" />
            <source src={content.hero.heroVideoMp4} type="video/mp4" />
          </video>
        </motion.div>
        <div className="hero__bg-veil" aria-hidden="true" />

        <div className="hero__content">
          <div className="hero__header-group">
            <motion.h1
              className="hero__brand-lockup"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={content.brand.logoFull}
                alt={content.brand.fullName}
                className="hero__brand-logo"
              />
            </motion.h1>

            <div className="hero__center">
              <div className="hero__features" role="list">
                {content.hero.features.map((feat, idx) => (
                  <button
                    key={feat}
                    type="button"
                    role="listitem"
                    className={`hero__feature-item ${idx === activeFeature ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveFeature(idx)}
                    onClick={() => setActiveFeature(idx)}
                  >
                    {feat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="hero__bottom">
            <div className="hero__bottom-left">
              <div className="hero__copy-block">
                <p className="hero__slogan">{content.hero.headline}</p>
                <p className="hero__description">{content.hero.description}</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenPreorder('alfa-v1')}
                className="cta-pill cta-pill--primary"
              >
                <span className="cta-pill__arrow-left" aria-hidden="true">
                  <ArrowRightIcon width={14} height={14} />
                </span>
                <span>{content.hero.ctaLabel}</span>
                <span className="cta-pill__arrow-right" aria-hidden="true">
                  <ArrowRightIcon width={14} height={14} />
                </span>
              </button>
            </div>

            <a href="#mision" className="hero__scroll-indicator" aria-label={content.hero.scrollAria}>
              <span className="hero__scroll-wheel" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
