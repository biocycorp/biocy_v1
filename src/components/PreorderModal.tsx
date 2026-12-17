import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { type PreorderProductId } from '../data/siteContent';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRightIcon, CloseIcon } from './Icons';
import './PreorderModal.css';

interface PreorderModalProps {
  open: boolean;
  initialProduct: PreorderProductId;
  onClose: () => void;
}

interface EditionVisual {
  swatchPrimary: string;
  swatchSecondary: string;
  previewImage: string;
  previewFit: 'cover' | 'contain';
  previewPosition: string;
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || '04542bdc-8199-447a-ac3b-f2ea86543169';

const EDITION_VISUALS: Record<PreorderProductId, EditionVisual[]> = {
  'alfa-v1': [
    {
      swatchPrimary: '#9D34F5',
      swatchSecondary: '#12020B',
      previewImage: '/assets/biocy/alfa-v1-labrador.jpeg',
      previewFit: 'cover',
      previewPosition: '62% center',
    },
    {
      swatchPrimary: '#6E6B74',
      swatchSecondary: '#12020B',
      previewImage: '/assets/biocy/alfa-v1-gris-chihuahua.jpeg',
      previewFit: 'cover',
      previewPosition: 'center 45%',
    },
  ],
  'mano-v1': [
    {
      swatchPrimary: '#9D34F5',
      swatchSecondary: '#79C943',
      previewImage: '/assets/biocy/mano-v1-2.jpeg',
      previewFit: 'contain',
      previewPosition: 'center center',
    },
    {
      swatchPrimary: '#26242B',
      swatchSecondary: '#8E8C94',
      previewImage: '/assets/biocy/mano-v1-gris-enbrazo.jpeg',
      previewFit: 'cover',
      previewPosition: '62% center',
    },
  ],
};

export function PreorderModal({ open, initialProduct, onClose }: PreorderModalProps) {
  const { lang, content } = useLanguage();
  const { modal } = content;

  const [selectedProduct, setSelectedProduct] = useState<PreorderProductId>(initialProduct);
  const [editionIndex, setEditionIndex] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const currentProduct =
    content.products.find((p) => p.id === selectedProduct) ?? content.products[0];
  const spec = modal.specs[selectedProduct];
  const visuals = EDITION_VISUALS[selectedProduct];
  const safeIndex = Math.min(editionIndex, visuals.length - 1);
  const activeVisual = visuals[safeIndex];
  const activeEditionText = spec.editions[safeIndex];

  useEffect(() => {
    setSelectedProduct(initialProduct);
    setEditionIndex(0);
    setConsent(false);
    setWebsite('');
    setErrorMsg('');
    setSubmitting(false);
    setSubmitted(false);
  }, [initialProduct, open]);

  useEffect(() => {
    setEditionIndex(0);
  }, [selectedProduct]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting || !consent) return;

    // Honeypot anti-bot check
    if (website.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      const formData = new FormData();
      formData.append('access_key', WEB3FORMS_ACCESS_KEY);
      formData.append(
        'subject',
        `[BIOCY Preventa] Nueva reserva de ${currentProduct.title} — ${name.trim()}`
      );
      formData.append('from_name', 'BIOCY Corporation Web');
      formData.append('replyto', email.trim());
      formData.append('Prototipo', currentProduct.title);
      formData.append('Acabado', activeEditionText.label);
      formData.append('Nombre', name.trim());
      formData.append('WhatsApp_Telefono', phone.trim());
      formData.append('Correo', email.trim());
      formData.append('Ciudad_y_Notas', notes.trim() || 'Sin notas adicionales');
      formData.append('Idioma', lang.toUpperCase());
      formData.append(
        'Autorizacion_Ley_1581',
        'Sí — Autoriza tratamiento de datos (Ley 1581 de 2012)'
      );

      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData,
      });

      const result = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (res.ok && result.success) {
        setSubmitted(true);
        return;
      }

      setErrorMsg(modal.errorGeneric);
    } catch {
      setErrorMsg(modal.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="preorder-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="preorder-modal-title"
        >
          <motion.div
            className="preorder-sheet"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Column: Live Hardware Dossier Preview */}
            <aside className="preorder-preview" aria-label={modal.previewAria}>
              <div className="preorder-preview__top">
                <span className="preorder-preview__code">{spec.code}</span>
                <span className="preorder-preview__batch">{modal.batchLabel}</span>
              </div>

              <div
                className={`preorder-preview__stage ${
                  activeVisual.previewFit === 'contain' ? 'preorder-preview__stage--contain' : ''
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeVisual.previewImage}
                    src={activeVisual.previewImage}
                    alt={activeEditionText.previewAlt}
                    className={`preorder-preview__img ${
                      activeVisual.previewFit === 'contain' ? 'is-contain' : ''
                    }`}
                    style={{ objectPosition: activeVisual.previewPosition }}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  />
                </AnimatePresence>
              </div>

              <div className="preorder-preview__footer">
                <div className="preorder-preview__title-row">
                  <strong className="preorder-preview__name">{currentProduct.title}</strong>
                  <span className="preorder-preview__edition">{activeEditionText.shortLabel}</span>
                </div>
                <p className="preorder-preview__meta">{spec.category}</p>
                <p className="preorder-preview__spec">{spec.spec}</p>
              </div>
            </aside>

            {/* Right Column: Architectural Preorder Form */}
            <div className="preorder-panel">
              <div className="preorder-panel__header">
                <div>
                  <p className="preorder-panel__kicker">{modal.kicker}</p>
                  <h3 id="preorder-modal-title" className="preorder-panel__title">
                    {modal.title}
                  </h3>
                </div>
                <button
                  type="button"
                  className="preorder-panel__close"
                  onClick={onClose}
                  aria-label={modal.closeAria}
                >
                  <CloseIcon width={18} height={18} />
                </button>
              </div>

              {submitted ? (
                <div className="preorder-success">
                  <span className="preorder-success__tag">{modal.successTag}</span>
                  <h4 className="preorder-success__title">
                    {modal.successGreetingPrefix} {name || modal.successGreetingFallback}!
                  </h4>
                  <p className="preorder-success__copy">
                    {modal.successBodyPrefix} <strong>{currentProduct.title}</strong>{' '}
                    {modal.successBodyIn} <strong>{activeEditionText.label}</strong>.{' '}
                    {modal.successBodySuffix}
                  </p>
                  <p className="preorder-success__handle">
                    {modal.successFollow} <strong>{content.brand.handle}</strong>
                  </p>
                  <button type="button" className="cta-pill cta-pill--primary" onClick={onClose}>
                    <span>{modal.successBack}</span>
                  </button>
                </div>
              ) : (
                <form className="preorder-form" onSubmit={handleSubmit}>
                  {/* 01 / PROTOTIPO */}
                  <div className="preorder-step">
                    <span className="preorder-step__label">{modal.step1}</span>
                    <div
                      className="preorder-proto-grid"
                      role="tablist"
                      aria-label={modal.selectProtoAria}
                    >
                      {content.products.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          role="tab"
                          aria-selected={selectedProduct === p.id}
                          className={`preorder-proto-btn ${selectedProduct === p.id ? 'is-active' : ''}`}
                          onClick={() => setSelectedProduct(p.id)}
                        >
                          <span className="preorder-proto-btn__name">{p.title}</span>
                          <span className="preorder-proto-btn__type">{p.shortType}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 02 / ACABADO */}
                  <div className="preorder-step">
                    <span className="preorder-step__label">{modal.step2}</span>
                    <div
                      className="preorder-swatch-grid"
                      role="radiogroup"
                      aria-label={modal.selectFinishAria}
                    >
                      {spec.editions.map((ed, idx) => {
                        const vis = visuals[idx];
                        const isSelected = safeIndex === idx;
                        return (
                          <button
                            key={ed.label}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            className={`preorder-swatch-btn ${isSelected ? 'is-active' : ''}`}
                            onClick={() => setEditionIndex(idx)}
                          >
                            <span
                              className="preorder-swatch-dot"
                              style={{
                                background: `linear-gradient(135deg, ${vis.swatchPrimary} 50%, ${vis.swatchSecondary} 50%)`,
                              }}
                              aria-hidden="true"
                            />
                            <span className="preorder-swatch-text">{ed.shortLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 03 / RESERVA */}
                  <div className="preorder-step">
                    <span className="preorder-step__label">{modal.step3}</span>

                    <div className="preorder-fields-row">
                      <label className="preorder-line-field">
                        <span>{modal.nameLabel}</span>
                        <input
                          type="text"
                          required
                          placeholder={modal.namePlaceholder}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </label>

                      <label className="preorder-line-field">
                        <span>{modal.phoneLabel}</span>
                        <input
                          type="tel"
                          required
                          placeholder={modal.phonePlaceholder}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </label>
                    </div>

                    <div className="preorder-fields-row">
                      <label className="preorder-line-field">
                        <span>{modal.emailLabel}</span>
                        <input
                          type="email"
                          required
                          placeholder={modal.emailPlaceholder}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </label>

                      <label className="preorder-line-field">
                        <span>{modal.notesLabel}</span>
                        <input
                          type="text"
                          placeholder={modal.notesPlaceholder}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Honeypot anti-bot field */}
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="preorder-hp"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <label className="preorder-consent">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                    />
                    <span>{modal.consentLabel}</span>
                  </label>

                  <p className="preorder-disclaimer">{modal.disclaimer}</p>

                  {errorMsg && (
                    <p className="preorder-error" role="alert">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="cta-pill cta-pill--primary preorder-submit"
                  >
                    <span className="cta-pill__arrow-left" aria-hidden="true">
                      <ArrowRightIcon width={14} height={14} />
                    </span>
                    <span>
                      {submitting
                        ? modal.submittingLabel
                        : `${modal.submitPrefix} ${currentProduct.title}`}
                    </span>
                    <span className="cta-pill__arrow-right" aria-hidden="true">
                      <ArrowRightIcon width={14} height={14} />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
