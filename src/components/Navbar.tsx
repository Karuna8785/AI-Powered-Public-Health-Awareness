import React, { useState } from 'react';
import { Globe, HeartPulse, LogOut, Menu, User, X } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';
import { Language, PageRoute, UserProfile } from '../types/health';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationBundle;
  user: UserProfile | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  language,
  onLanguageChange,
  t,
  user,
  onLogout,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: { id: PageRoute; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'chat', label: t.nav.chat },
    { id: 'diseases', label: t.nav.diseases },
    { id: 'prevention', label: t.nav.prevention },
    { id: 'dashboard', label: t.nav.dashboard },
    { id: 'about', label: t.nav.about },
  ];

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button className="brand" onClick={() => handleNav('home')} aria-label="HealthAI Home">
          <span className="brand-badge">
            <HeartPulse size={22} />
          </span>
          <span>{t.brandName}</span>
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main Navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <label className="lang-select" aria-label={t.nav.language}>
            <Globe size={16} color="#087A59" />
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              aria-label={t.nav.language}
            >
              <option value="en">English</option>
              <option value="te">తెలుగు</option>
              <option value="hi">हिन्दी</option>
            </select>
          </label>

          {user ? (
            <button className="btn btn-secondary btn-sm" onClick={onLogout} title={user.email}>
              <User size={15} />
              <span>{user.name.split(' ')[0]}</span>
              <LogOut size={14} />
            </button>
          ) : (
            <button
              className={`btn btn-sm ${currentPage === 'auth' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleNav('auth')}
            >
              {t.nav.loginRegister}
            </button>
          )}

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};
