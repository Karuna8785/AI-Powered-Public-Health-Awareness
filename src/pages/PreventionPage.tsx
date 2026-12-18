import React from 'react';
import { CheckCircle2, Circle, ShieldCheck } from 'lucide-react';
import { preventionData } from '../data/prevention';
import { TranslationBundle } from '../i18n/translations';
import { Language } from '../types/health';

interface PreventionPageProps {
  t: TranslationBundle;
  language: Language;
  completedIds: string[];
  onToggleComplete: (id: string) => void;
}

export const PreventionPage: React.FC<PreventionPageProps> = ({
  t,
  language,
  completedIds,
  onToggleComplete,
}) => {
  const progressPct = Math.round((completedIds.length / preventionData.length) * 100);

  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ margin: '0 0 6px', color: '#142F48' }}>{t.prevention.title}</h1>
          <p style={{ margin: 0, color: '#64748B' }}>{t.prevention.subtitle}</p>
        </div>

        <div className="card" style={{ marginBottom: 24, background: '#E7F9F3' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#142F48' }}>
              <ShieldCheck size={20} color="#087A59" />
              {t.prevention.progressLabel}
            </strong>
            <strong style={{ color: '#087A59' }}>
              {completedIds.length} / {preventionData.length} ({progressPct}%)
            </strong>
          </div>
          <div style={{ height: 10, borderRadius: 999, background: '#D8F4EB', overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${progressPct}%`,
                background: '#087A59',
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>

        <div className="grid-2">
          {preventionData.map((item) => {
            const done = completedIds.includes(item.id);
            return (
              <article key={item.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                  <div>
                    <h2 style={{ margin: '0 0 6px', fontSize: '1.2rem', color: '#142F48' }}>
                      {item.title[language]}
                    </h2>
                    <p style={{ margin: 0, color: '#64748B', fontSize: '0.92rem' }}>
                      {item.description[language]}
                    </p>
                  </div>
                  <button
                    className={`btn btn-sm ${done ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => onToggleComplete(item.id)}
                  >
                    {done ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                    {done ? t.prevention.completed : t.prevention.markDone}
                  </button>
                </div>
                <ul style={{ margin: '14px 0 0', paddingLeft: 18, fontSize: '0.92rem' }}>
                  {item.steps[language].map((step) => (
                    <li key={step} style={{ marginBottom: 6 }}>
                      {step}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
