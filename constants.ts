import type { Language, Difficulty } from './types';

export const LANGUAGES: Language[] = [
  { code: 'hu', name: 'Magyar' },
  { code: 'en', name: 'Angol' },
  { code: 'de', name: 'Német' },
  { code: 'es', name: 'Spanyol' },
  { code: 'fr', name: 'Francia' },
  { code: 'it', name: 'Olasz' },
  { code: 'la', name: 'Latin' },
];

export const DIFFICULTIES: Difficulty[] = [
  { level: 'A1', name: 'Nagyon Kezdő', description: 'beginner (A1 level)' },
  { level: 'A2', name: 'Kezdő', description: 'elementary (A2 level)' },
  { level: 'B1', name: 'Középhaladó', description: 'intermediate (B1 level)' },
  { level: 'B2', name: 'Haladó', description: 'upper-intermediate (B2 level)' },
  { level: 'C1', name: 'Mester', description: 'advanced (C1 level)' },
];

export const TOPIC_SUGGESTIONS: string[] = [
    'Reptér',
    'Kirándulás a természetben',
    'Iskola',
    'Tömegközlekedés',
    'Étteremben',
    'Vásárlás',
    'Időjárás',
    'Család és barátok'
];