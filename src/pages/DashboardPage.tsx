import React from 'react';
import { Activity, AlertTriangle, Bookmark, ShieldCheck } from 'lucide-react';
import { diseasesData } from '../data/diseases';
import { preventionData } from '../data/prevention';
import { TranslationBundle } from '../i18n/translations';
import { Language, PageRoute, RiskLevel } from '../types/health';

interface DashboardPageProps {
  t: TranslationBundle;
  language: Language;
  savedIds: string[];
  completedPreventionIds: string[];
  recentChecks: { id: string; query: string; riskLevel: RiskLevel; date: string }[];
  onNavigate: (page: PageRoute) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  t,
  language,
  savedIds,
  completedPreventionIds,
  recentChecks,
  onNavigate,
}) => {
  const savedDiseases = diseasesData.filter((d) => savedIds.includes(d.id));

  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ margin: '0 0 6px', color: '#142F48' }}>{t.dashboard.title}</h1>
          <p style={{ margin: 0, color: '#64748B' }}>{t.dashboard.subtitle}</p>
        </div>

        <div className="grid-3" style={{ marginBottom: 28 }}>
          <div className="card" style={{ background: '#E7F9F3' }}>
            <div className="icon-box" style={{ background: '#FFFFFF' }}>
              <Bookmark size={22} />
            </div>
            <strong style={{ fontSize: '1.8rem', color: '#087A59' }}>{savedDiseases.length}</strong>
            <div style={{ color: '#142F48', fontWeight: 600 }}>{t.dashboard.savedDiseases}</div>
          </div>

          <div className="card" style={{ background: '#E7F9F3' }}>
            <div className="icon-box" style={{ background: '#FFFFFF' }}>
              <ShieldCheck size={22} />
            </div>
            <strong style={{ fontSize: '1.8rem', color: '#087A59' }}>
              {completedPreventionIds.length} / {preventionData.length}
            </strong>
            <div style={{ color: '#142F48', fontWeight: 600 }}>{t.dashboard.preventionProgress}</div>
          </div>

          <div className="card" style={{ background: '#E7F9F3' }}>
            <div className="icon-box" style={{ background: '#FFFFFF' }}>
              <Activity size={22} />
            </div>
            <strong style={{ fontSize: '1.8rem', color: '#087A59' }}>{recentChecks.length}</strong>
            <div style={{ color: '#142F48', fontWeight: 600 }}>{t.dashboard.recentChecks}</div>
          </div>
        </div>

        <div className="grid-2">
          <div className="card">
            <h2 style={{ margin: '0 0 14px', fontSize: '1.15rem', color: '#142F48' }}>
              {t.dashboard.savedDiseases}
            </h2>
            {savedDiseases.length === 0 ? (
              <div>
                <p style={{ color: '#64748B' }}>{t.dashboard.noSaved}</p>
                <button className="btn btn-secondary btn-sm" onClick={() => onNavigate('diseases')}>
                  {t.hero.exploreButton}
                </button>
              </div>
            ) : (
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {savedDiseases.map((d) => (
                  <li key={d.id} style={{ marginBottom: 8 }}>
                    <strong>{d.name[language]}</strong> – <span style={{ color: '#64748B' }}>{d.summary[language]}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="card">
            <h2 style={{ margin: '0 0 14px', fontSize: '1.15rem', color: '#142F48' }}>
              {t.dashboard.recentChecks}
            </h2>
            {recentChecks.length === 0 ? (
              <div>
                <p style={{ color: '#64748B' }}>{t.dashboard.noChecks}</p>
                <button className="btn btn-primary btn-sm" onClick={() => onNavigate('chat')}>
                  {t.hero.askButton}
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {recentChecks.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 12px',
                      borderRadius: 10,
                      border: '1px solid #DCEAE6',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{item.query}</div>
                      <div style={{ fontSize: '0.78rem', color: '#64748B' }}>{item.date}</div>
                    </div>
                    <span
                      className={`badge ${
                        item.riskLevel === 'urgent'
                          ? 'badge-urgent'
                          : item.riskLevel === 'moderate'
                          ? 'badge-moderate'
                          : 'badge-low'
                      }`}
                    >
                      {item.riskLevel.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card" style={{ marginTop: 24 }}>
          <h2 style={{ margin: '0 0 14px', fontSize: '1.15rem', color: '#142F48' }}>
            {t.dashboard.alertsTitle}
          </h2>
          <div className="grid-2">
            {t.dashboard.alerts.map((alert) => (
              <div
                key={alert.title}
                style={{
                  background: alert.level === 'warning' ? '#FFF3D6' : '#E7F9F3',
                  border: `1px solid ${alert.level === 'warning' ? '#F4A51C' : '#12A99A'}`,
                  borderRadius: 12,
                  padding: 16,
                  display: 'flex',
                  gap: 12,
                }}
              >
                <AlertTriangle size={20} color={alert.level === 'warning' ? '#F4A51C' : '#087A59'} />
                <div>
                  <strong>{alert.title}</strong>
                  <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: '#142F48' }}>{alert.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
