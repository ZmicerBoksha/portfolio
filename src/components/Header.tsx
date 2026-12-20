import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { useI18n } from '../i18n';
import type { Language } from '../i18n';
import './Header.css';

const languages: Language[] = ['en', 'ru'];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useI18n();

  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#projects', label: t.nav.projects },
    { href: '#experience', label: t.nav.experience },
    { href: '#speaking', label: t.nav.speaking },
    { href: '#skills', label: t.nav.skills },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" className="site-header__brand" onClick={() => setOpen(false)}>
          <span className="site-header__monogram">{profile.initials}</span>
          <span className="site-header__name">{t.person.name}</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul className={`site-nav__list ${open ? 'is-open' : ''}`}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__controls">
          <div className="lang-switch" role="group" aria-label={t.nav.languageLabel}>
            {languages.map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-switch__btn ${lang === code ? 'is-active' : ''}`}
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="site-header__toggle"
            aria-expanded={open}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}