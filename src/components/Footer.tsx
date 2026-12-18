import React from 'react';
import { HeartPulse } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';
import { PageRoute } from '../types/health';

interface FooterProps {
  t: TranslationBundle;
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ t, onNavigate }) => {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ maxWidth: 460 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: '1.15rem' }}>
              <HeartPulse size={22} color="#12A99A" />
              <span>HealthAI – AI-Powered Public Health Awareness</span>
            </div>
            <p>{t.disclaimer.text}</p>
          </div>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'center' }}>
            <button className="nav-link" style={{ color: '#E7F9F3' }} onClick={() => onNavigate('home')}>
              {t.nav.home}
            </button>
            <button className="nav-link" style={{ color: '#E7F9F3' }} onClick={() => onNavigate('chat')}>
              {t.nav.chat}
            </button>
            <button className="nav-link" style={{ color: '#E7F9F3' }} onClick={() => onNavigate('diseases')}>
              {t.nav.diseases}
            </button>
            <button className="nav-link" style={{ color: '#E7F9F3' }} onClick={() => onNavigate('prevention')}>
              {t.nav.prevention}
            </button>
            <button className="nav-link" style={{ color: '#E7F9F3' }} onClick={() => onNavigate('about')}>
              {t.nav.about}
            </button>
          </div>
        </div>
        <p style={{ marginTop: 24, borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 16 }}>
          © {new Date().getFullYear()} HealthAI. Educational Public Health Platform.
        </p>
      </div>
    </footer>
  );
};
