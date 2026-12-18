import React, { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, MessageSquareHeart, Search } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { diseasesData } from '../data/diseases';
import { TranslationBundle } from '../i18n/translations';
import { DiseaseCategory, Language } from '../types/health';

interface DiseasesPageProps {
  t: TranslationBundle;
  language: Language;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onAskAI: (prompt: string) => void;
}

export const DiseasesPage: React.FC<DiseasesPageProps> = ({
  t,
  language,
  savedIds,
  onToggleSave,
  onAskAI,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | DiseaseCategory>('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return diseasesData.filter((d) => {
      const catMatch = category === 'all' || d.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        d.name[language].toLowerCase().includes(q) ||
        d.name.en.toLowerCase().includes(q) ||
        d.summary[language].toLowerCase().includes(q) ||
        d.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [search, category, language]);

  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ margin: '0 0 6px', color: '#142F48' }}>{t.diseases.title}</h1>
          <p style={{ margin: 0, color: '#64748B' }}>{t.diseases.subtitle}</p>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 26,
            alignItems: 'center',
          }}
        >
          <div style={{ position: 'relative', flex: '1 1 280px' }}>
            <Search
              size={18}
              color="#64748B"
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              className="input-control"
              style={{ paddingLeft: 38 }}
              placeholder={t.diseases.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="input-control"
            style={{ width: 'auto', minWidth: 180 }}
            value={category}
            onChange={(e) => setCategory(e.target.value as 'all' | DiseaseCategory)}
            aria-label="Filter by category"
          >
            <option value="all">{t.diseases.allCategories}</option>
            <option value="respiratory">Respiratory</option>
            <option value="vector-borne">Vector-Borne</option>
            <option value="chronic">Chronic</option>
            <option value="waterborne">Waterborne</option>
            <option value="neurological">Neurological</option>
          </select>
        </div>

        <div className="grid-2">
          {filtered.map((d) => {
            const isSaved = savedIds.includes(d.id);
            return (
              <article key={d.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
                  <div>
                    <span className="badge badge-info" style={{ marginBottom: 8 }}>
                      {d.category}
                    </span>
                    <h2 style={{ margin: '0 0 6px', fontSize: '1.25rem', color: '#142F48' }}>
                      {d.name[language]}
                    </h2>
                  </div>
                  <button
                    className={`btn btn-sm ${isSaved ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => onToggleSave(d.id)}
                  >
                    {isSaved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
                    {isSaved ? t.diseases.savedButton : t.diseases.saveButton}
                  </button>
                </div>

                <p style={{ color: '#64748B', marginTop: 6 }}>{d.summary[language]}</p>

                <div style={{ marginTop: 12 }}>
                  <strong style={{ fontSize: '0.88rem', color: '#142F48' }}>{t.diseases.causesLabel}: </strong>
                  <span style={{ fontSize: '0.9rem', color: '#64748B' }}>{d.causes[language]}</span>
                </div>

                <div style={{ marginTop: 14 }}>
                  <strong style={{ fontSize: '0.88rem', color: '#087A59' }}>{t.diseases.symptomsLabel}:</strong>
                  <ul style={{ margin: '6px 0', paddingLeft: 18, fontSize: '0.9rem' }}>
                    {d.symptoms[language].map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginTop: 12 }}>
                  <strong style={{ fontSize: '0.88rem', color: '#075B46' }}>{t.diseases.preventionLabel}:</strong>
                  <ul style={{ margin: '6px 0', paddingLeft: 18, fontSize: '0.9rem' }}>
                    {d.prevention[language].map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    marginTop: 12,
                    background: '#FFF3D6',
                    borderRadius: 10,
                    padding: '10px 14px',
                  }}
                >
                  <strong style={{ fontSize: '0.86rem', color: '#9A6000' }}>{t.diseases.seekHelpLabel}:</strong>
                  <ul style={{ margin: '4px 0 0', paddingLeft: 18, fontSize: '0.86rem' }}>
                    {d.whenToSeekHelp[language].map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginTop: 16 }}>
                  <button
                    className="btn btn-teal btn-sm"
                    onClick={() => onAskAI(`${d.name[language]} symptoms and prevention`)}
                  >
                    <MessageSquareHeart size={15} />
                    {t.diseases.askAboutButton}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div style={{ marginTop: 28 }}>
          <DisclaimerBanner t={t} />
        </div>
      </div>
    </section>
  );
};
