
export interface Scan {
  id: string;
  title: string;
  langCode: string;
  timestamp: string;
  imageUrl: string;
  sourceLabel: string;
  extractedLines: string[];
}

export interface VocabularyItem {
  id: string;
  term: string;
  definition: string;
  imageUrl: string;
  dateAdded: string;
}

export enum View {
  HOME = 'home',
  LIBRARY = 'library',
  PRACTICE = 'practice',
  SETTINGS = 'settings',
  SCAN = 'scan',
  DETAIL = 'detail',
  AI_ANALYSIS = 'ai_analysis',
  CHALLENGE = 'challenge'
}

export interface AppSettings {
  targetLanguage: string;
}

export const SUPPORTED_LANGUAGES = [
  { code: 'zh', name: 'Chinese' },
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' }
];
