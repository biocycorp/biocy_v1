import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import './BenefitsSection.css';

const LIVE_DELTAS = [1, -2, 3, 1, -1, 2, -3, 2, 1, -2, 4, -1];
const LIVE_INTERVALS_MS = [1650, 2100, 1800, 2400, 1550, 2250, 1900, 2600];

function DemandCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    let timerId = 0;
    let cancelled = false;
    let stepIdx = 0;
    const duration = 1200;
    const start = performance.now();

    const minBound = target - 25;
    const maxBound = target + 55;

    const scheduleLiveTick = () => {
      if (cancelled) return;
      const delay = LIVE_INTERVALS_MS[stepIdx % LIVE_INTERVALS_MS.length];
      timerId = window.setTimeout(() => {
        if (cancelled) return;
        const delta = LIVE_DELTAS[stepIdx % LIVE_DELTAS.length];
        stepIdx += 1;
        setValue((prev) => {
          const next = prev + delta;
          if (next < minBound) return minBound + Math.abs(delta);
          if (next > maxBound) return maxBound - Math.abs(delta);
          return next;
        });
        scheduleLiveTick();
      }, delay);
    };

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        scheduleLiveTick();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [inView, target]);

  return (
    <span ref={ref} className="benefits__sound-big">
      +{value.toLocaleString('en-US')}
    </span>
  );
}

export function BenefitsSection() {
  const { content } = useLanguage();
  const { benefits } = content;

  return (
    <section id="vision" className="benefits" data-section="Benefits Section">
      <div className="benefits__container">
        <motion.div
          className="benefits__heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="section-h2 benefits__title">
            {benefits.headingPrefix}
            <span className="text-accent">{benefits.headingAccent}</span>
          </h2>
          <p className="section-subtitle benefits__subtitle">{benefits.subtitle}</p>
        </motion.div>

        <div className="benefits__wrapper">
          <div className="benefits__grid-left">
            {/* Card 1: Roadmap 2019 -> 2030 */}
            <div className="benefits__card benefits__stat-card">
              <div className="benefits__stat-inner">
                <p className="benefits__stat-label">{benefits.roadmapCard.topLabel}</p>
                <p className="benefits__stat-number">{benefits.roadmapCard.value}</p>
                <p className="benefits__stat-foot">{benefits.roadmapCard.bottomLabel}</p>
              </div>
            </div>

            {/* Card 2: Macro mechanical detail (no text) */}
            <div className="benefits__card benefits__macro-card">
              <img
                src={benefits.macroCard.bgImage}
                alt={benefits.macroCard.alt}
                className="benefits__card-bg"
                width={341}
                height={320}
              />
            </div>

            {/* Card 4: Lavanda Pastel Live Demand Counter */}
            <div className="benefits__card benefits__sound-card">
              <div className="benefits__sound-content">
                <span className="benefits__sound-kicker">
                  <span className="benefits__live-dot" aria-hidden="true" />
                  <span>{benefits.demandCard.kicker}</span>
                </span>
                <DemandCounter target={14800} />
                <div className="benefits__sound-lines">
                  <h4 className="benefits__sound-line">{benefits.demandCard.headline}</h4>
                  <p className="benefits__sound-sub">{benefits.demandCard.subcopy}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="benefits__col-right">
            {/* Card 3: Right vertical Prototipos V1.0 */}
            <div className="benefits__card benefits__app-card">
              <img
                src={benefits.linesCard.bgImage}
                alt={benefits.linesCard.alt}
                className="benefits__card-bg benefits__app-img"
                width={470}
                height={560}
              />
              <div className="benefits__app-scrim" aria-hidden="true" />
              <div className="benefits__app-inner">
                <span className="benefits__app-badge">{benefits.linesCard.badgeText}</span>

                <div className="benefits__app-review">
                  <h4 className="benefits__app-rating">{benefits.linesCard.statBig}</h4>
                  <p className="benefits__app-count">{benefits.linesCard.statSub}</p>
                </div>
              </div>
            </div>

            {/* Card 5: Obsidian status bar (pure typography, no icon) */}
            <div className="benefits__card benefits__clock-card">
              <p className="benefits__clock-text">{benefits.statusBar.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
