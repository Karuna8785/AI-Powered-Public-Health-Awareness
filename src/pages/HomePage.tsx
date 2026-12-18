import React from 'react';
import {
  Activity,
  AlertCircle,
  BookOpen,
  Bot,
  Globe,
  MessageSquareHeart,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { TranslationBundle } from '../i18n/translations';
import { PageRoute } from '../types/health';

interface HomePageProps {
  t: TranslationBundle;
  onNavigate: (page: PageRoute) => void;
}

const featureIcons = [Bot, Activity, BookOpen, ShieldCheck, AlertCircle, Globe];

export const HomePage: React.FC<HomePageProps> = ({ t, onNavigate }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-pill">
              <Stethoscope size={16} />
              {t.hero.badge}
            </span>
            <h1>{t.hero.heading}</h1>
            <p>{t.hero.description}</p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => onNavigate('chat')}>
                <MessageSquareHeart size={19} />
                {t.hero.askButton}
              </button>
              <button className="btn btn-secondary" onClick={() => onNavigate('diseases')}>
                <BookOpen size={19} />
                {t.hero.exploreButton}
              </button>
            </div>
          </div>

          <div className="hero-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <strong style={{ color: '#142F48', fontSize: '1.05rem' }}>HealthAI Quick Overview</strong>
              <span className="badge badge-low">EN • తెలుగు • हिन्दी</span>
            </div>
            <div className="hero-stat-grid">
              <div className="hero-stat">
                <strong>8+</strong>
                <span>{t.hero.statDiseases}</span>
              </div>
              <div className="hero-stat">
                <strong>3</strong>
                <span>{t.hero.statLanguages}</span>
              </div>
              <div className="hero-stat">
                <strong>3</strong>
                <span>{t.hero.statTriage}</span>
              </div>
              <div className="hero-stat">
                <strong>24/7</strong>
                <span>{t.hero.statAvailable}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>{t.features.title}</h2>
            <p>{t.features.subtitle}</p>
          </div>
          <div className="grid-3">
            {t.features.items.map((item, idx) => {
              const Icon = featureIcons[idx % featureIcons.length];
              return (
                <article key={item.title} className="card">
                  <div className="icon-box">
                    <Icon size={24} />
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: '1.1rem', color: '#142F48' }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, color: '#64748B', fontSize: '0.95rem' }}>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>{t.howItWorks.title}</h2>
            <p>{t.howItWorks.subtitle}</p>
          </div>
          <div className="grid-5">
            {t.howItWorks.steps.map((step, index) => (
              <div key={step.title} className="card">
                <div className="step-number">{index + 1}</div>
                <h3 style={{ margin: '0 0 8px', fontSize: '1rem', color: '#142F48' }}>{step.title}</h3>
                <p style={{ margin: 0, color: '#64748B', fontSize: '0.88rem' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Disclaimer */}
      <section className="section" style={{ paddingBottom: 20 }}>
        <div className="container">
          <DisclaimerBanner t={t} />
        </div>
      </section>
    </div>
  );
};
