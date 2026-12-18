import { diseasesData } from '../data/diseases';
import { AIResponseData, DiseaseInfo, Language, RiskLevel } from '../types/health';

const URGENT_KEYWORDS = [
  'chest pain',
  'difficulty breathing',
  'shortness of breath',
  'cannot breathe',
  'bleeding',
  'unconscious',
  'seizure',
  'confusion',
  'bluish',
  'thunderclap',
  'stiff neck',
  'slurred speech',
  'ఛాతీ నొప్పి',
  'శ్వాస',
  'రక్తస్రావం',
  'సీने में दर्द',
  'सांस लेने में कठिनाई',
  'खून',
];

const MODERATE_KEYWORDS = [
  'high fever',
  'joint pain',
  'rash',
  'vomiting',
  'dehydration',
  'wheezing',
  'blurred vision',
  'chills',
  'dengue',
  'malaria',
  'hypertension',
  'bp',
  'జ్వరం',
  'కీళ్ల నొప్పులు',
  'వాంతులు',
  'तेज बुखार',
  'जोड़ों',
  'उल्टी',
];

const RISK_REASONS: Record<RiskLevel, Record<Language, string>> = {
  urgent: {
    en: 'Potential red-flag symptom detected. Immediate medical evaluation is strongly advised.',
    te: 'అత్యవసర హెచ్చరిక లక్షణం గుర్తించబడింది. వెంటనే వైద్య సహాయం తీసుకోవడం అవసరం.',
    hi: 'संभावित गंभीर चेतावनी संकेत मिला है। तुरंत चिकित्सा मूल्यांकन की सलाह दी जाती है।',
  },
  moderate: {
    en: 'Moderate symptom pattern detected. Schedule a timely consultation with a healthcare professional.',
    te: 'మధ్యస్థ ప్రమాద లక్షణాలు గుర్తించబడ్డాయి. త్వరలో వైద్యుడిని సంప్రదించండి.',
    hi: 'मध्यम जोखिम के लक्षण पाए गए हैं। समय पर डॉक्टर से परामर्श लें।',
  },
  low: {
    en: 'General awareness or mild symptom query. Monitor symptoms closely and follow preventive care.',
    te: 'సాధారణ అవగాహన లేదా తేలికపాటి లక్షణాలు. జాగ్రత్తలు తీసుకుంటూ గమనించండి.',
    hi: 'सामान्य जागरूकता या हल्के लक्षण। लक्षणों की निगरानी करें और निवारक देखभाल अपनाएँ।',
  },
};

export function detectRiskLevel(query: string, matched: DiseaseInfo[]): RiskLevel {
  const q = query.toLowerCase();
  if (URGENT_KEYWORDS.some((kw) => q.includes(kw))) {
    return 'urgent';
  }
  if (MODERATE_KEYWORDS.some((kw) => q.includes(kw))) {
    return 'moderate';
  }
  if (matched.some((d) => d.defaultRisk === 'moderate')) {
    return 'moderate';
  }
  return 'low';
}

export function matchDiseases(query: string): DiseaseInfo[] {
  const q = query.toLowerCase();
  const scored = diseasesData
    .map((disease) => {
      let score = 0;
      if (q.includes(disease.name.en.toLowerCase())) score += 5;
      for (const kw of disease.keywords) {
        if (q.includes(kw.toLowerCase())) {
          score += 2;
        }
      }
      return { disease, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return [diseasesData[0], diseasesData[1]];
  }
  return scored.slice(0, 3).map((s) => s.disease);
}

export function analyzeHealthQuery(query: string, lang: Language): AIResponseData {
  const matchedDiseases = matchDiseases(query);
  const riskLevel = detectRiskLevel(query, matchedDiseases);

  const primary = matchedDiseases[0];
  const selfCareTips = Array.from(
    new Set(matchedDiseases.flatMap((d) => d.prevention[lang]))
  ).slice(0, 4);

  const seekHelpWhen = Array.from(
    new Set(matchedDiseases.flatMap((d) => d.whenToSeekHelp[lang]))
  ).slice(0, 4);

  const summaryByLang: Record<Language, string> = {
    en: `Based on your query, the most relevant public health topic is ${primary.name.en}. ${primary.summary.en}`,
    te: `మీ ప్రశ్న ఆధారంగా, సంబంధిత ప్రజా ఆరోగ్య అంశం ${primary.name.te}. ${primary.summary.te}`,
    hi: `आपके प्रश्न के आधार पर, सबसे प्रासंगिक स्वास्थ्य विषय ${primary.name.hi} है। ${primary.summary.hi}`,
  };

  const pipelineLabels: Record<Language, [string, string, string, string, string]> = {
    en: [
      'Ask a Question',
      'AI Understands Your Query',
      'Trusted Information is Retrieved',
      'Risk Awareness is Performed',
      'You Receive a Helpful Response',
    ],
    te: [
      'ప్రశ్న అడగండి',
      'AI మీ ప్రశ్నను అర్థం చేసుకుంటుంది',
      'నమ్మకమైన సమాచారం పొందబడుతుంది',
      'ప్రమాద అవగాహన చేయబడుతుంది',
      'మీరు సహాయక సమాధానం పొందుతారు',
    ],
    hi: [
      'प्रश्न पूछें',
      'AI आपका प्रश्न समझता है',
      'विश्वसनीय जानकारी प्राप्त होती है',
      'जोखिम जागरूकता की जाती है',
      'आपको उपयोगी उत्तर मिलता है',
    ],
  };

  const labels = pipelineLabels[lang];

  return {
    summary: summaryByLang[lang],
    riskLevel,
    riskReason: RISK_REASONS[riskLevel][lang],
    matchedDiseases,
    selfCareTips,
    seekHelpWhen,
    pipelineTrace: [
      { step: 1, label: labels[0], detail: `"${query.slice(0, 60)}${query.length > 60 ? '...' : ''}"` },
      { step: 2, label: labels[1], detail: `${matchedDiseases.length} condition(s) matched` },
      { step: 3, label: labels[2], detail: primary.name[lang] },
      { step: 4, label: labels[3], detail: riskLevel.toUpperCase() },
      { step: 5, label: labels[4], detail: `${selfCareTips.length} tips & ${seekHelpWhen.length} warning signs` },
    ],
  };
}
