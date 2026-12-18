import React from 'react';
import { CheckCircle2, HeartHandshake } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { TranslationBundle } from '../i18n/translations';

interface AboutPageProps {
  t: TranslationBundle;
}

export const AboutPage: React.FC<AboutPageProps> = ({ t }) => {
  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ margin: '0 0 6px', color: '#142F48' }}>{t.about.title}</h1>
          <p style={{ margin: 0, color: '#64748B' }}>{t.about.subtitle}</p>
        </div>

        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div className="card">
            <div className="icon-box">
              <HeartHandshake size={24} />
            </div>
            <h2 style={{ margin: '0 0 10px', color: '#142F48' }}>{t.about.missionTitle}</h2>
            <p style={{ margin: 0, color: '#64748B' }}>{t.about.missionBody}</p>
          </div>

          <div className="card" style={{ background: '#E7F9F3' }}>
            <h2 style={{ margin: '0 0 12px', color: '#142F48' }}>{t.about.pillarsTitle}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {t.about.pillars.map((pillar) => (
                <div key={pillar} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                  <CheckCircle2 size={18} color="#087A59" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DisclaimerBanner t={t} />
      </div>
    </section>
  );
};
