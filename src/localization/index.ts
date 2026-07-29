import { translations } from './translations';
import { Language } from '../types';

export const t = (language: Language, key: string): string => {
  return translations[language][key] ?? translations.en[key] ?? key;
};
