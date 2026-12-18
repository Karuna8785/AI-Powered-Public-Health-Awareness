import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';

interface DisclaimerBannerProps {
  t: TranslationBundle;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ t }) => {
  return (
    <div className="disclaimer-banner" role="note" aria-label={t.disclaimer.title}>
      <AlertTriangle size={22} />
      <div>
        <strong>{t.disclaimer.title}: </strong>
        <span>{t.disclaimer.text}</span>
      </div>
    </div>
  );
};
