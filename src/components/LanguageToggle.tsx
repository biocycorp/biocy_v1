import { useLanguage } from '../context/LanguageContext';
import './LanguageToggle.css';

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="lang-toggle"
      role="group"
      aria-label={lang === 'es' ? 'Cambiar idioma' : 'Switch language'}
    >
      <button
        type="button"
        className={`lang-toggle__btn ${lang === 'es' ? 'is-active' : ''}`}
        aria-pressed={lang === 'es'}
        onClick={() => setLang('es')}
      >
        ES
      </button>
      <button
        type="button"
        className={`lang-toggle__btn ${lang === 'en' ? 'is-active' : ''}`}
        aria-pressed={lang === 'en'}
        onClick={() => setLang('en')}
      >
        EN
      </button>
    </div>
  );
}
