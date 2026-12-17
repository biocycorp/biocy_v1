import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import './Navbar.css';

export function Navbar() {
  const { content } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar" data-section="Navbar" aria-label={content.nav.ariaLabel}>
      <div className="navbar__container">
        <div className="navbar__brand" />
        <div className="navbar__menu-anchor" ref={menuRef}>
          <div className={`navbar__pill ${open ? 'navbar__pill--open' : ''}`}>
            <button
              type="button"
              className="navbar__trigger"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="navbar-dropdown"
            >
              <span className="navbar__label">{content.nav.menuLabel}</span>
              <span className="navbar__dots" aria-hidden="true">
                <span className={`navbar__dot navbar__dot--top ${open ? 'is-open' : ''}`} />
                <span className={`navbar__dot navbar__dot--bottom ${open ? 'is-open' : ''}`} />
              </span>
            </button>

            <div
              id="navbar-dropdown"
              className={`navbar__dropdown ${open ? 'is-open' : ''}`}
              aria-hidden={!open}
            >
              <div className="navbar__dropdown-inner">
                <div className="navbar__links">
                  {content.nav.links.map((link) => (
                    <a
                      key={link.href + link.label}
                      href={link.href}
                      className="navbar__link"
                      tabIndex={open ? 0 : -1}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
