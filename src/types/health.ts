export type Language = 'en' | 'te' | 'hi';

export type PageRoute =
  | 'home'
  | 'chat'
  | 'diseases'
  | 'prevention'
  | 'dashboard'
  | 'about'
  | 'auth';

export type RiskLevel = 'low' | 'moderate' | 'urgent';

export type DiseaseCategory =
  | 'respiratory'
  | 'vector-borne'
  | 'chronic'
  | 'waterborne'
  | 'neurological';

export interface LocalizedText {
  en: string;
  te: string;
  hi: string;
}

export interface LocalizedList {
  en: string[];
  te: string[];
  hi: string[];
}

export interface DiseaseInfo {
  id: string;
  category: DiseaseCategory;
  name: LocalizedText;
  summary: LocalizedText;
  causes: LocalizedText;
  symptoms: LocalizedList;
  prevention: LocalizedList;
  whenToSeekHelp: LocalizedList;
  defaultRisk: RiskLevel;
  keywords: string[];
}

export interface PreventionItem {
  id: string;
  category: 'hygiene' | 'nutrition' | 'vector' | 'screening' | 'mental' | 'seasonal';
  title: LocalizedText;
  description: LocalizedText;
  steps: LocalizedList;
}

export interface PipelineStepResult {
  step: number;
  label: string;
  detail: string;
}

export interface AIResponseData {
  summary: string;
  riskLevel: RiskLevel;
  riskReason: string;
  matchedDiseases: DiseaseInfo[];
  selfCareTips: string[];
  seekHelpWhen: string[];
  pipelineTrace: PipelineStepResult[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  response?: AIResponseData;
}

export interface UserProfile {
  name: string;
  email: string;
  preferredLanguage: Language;
  savedDiseaseIds: string[];
  completedPreventionIds: string[];
  recentChecks: {
    id: string;
    query: string;
    riskLevel: RiskLevel;
    date: string;
  }[];
}
