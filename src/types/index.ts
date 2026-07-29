export type Language = 'en' | 'ru' | 'uz' | 'tg' | 'ky' | 'fr' | 'es' | 'de';

export type ThemeMode = 'light' | 'dark';

export type CalculationMethod = 0 | 1 | 2 | 3 | 4 | 12;

export type TimeFormat = '12h' | '24h';

export interface LocationCoords {
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
}

export interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export interface DailyPrayerData {
  date: string;
  hijriDate: string;
  timings: PrayerTimings;
}

export interface PrayerData {
  today: DailyPrayerData;
  next7Days: DailyPrayerData[];
}

export interface QiblaData {
  direction: number;
  distanceKm: number;
}

export interface Surah {
  number: number;
  englishName: string;
  name: string;
  numberOfAyahs: number;
  revelationType: string;
}

export interface Ayah {
  number: number;
  text: string;
  transliteration?: string;
  translation: string;
  surahNumber: number;
}

export interface DhikrItem {
  id: string;
  category: string;
  text: string;
  transliteration: string;
  translation: string;
  targetCount: number;
}

export interface AppSettings {
  language: Language;
  theme: ThemeMode;
  notificationsEnabled: boolean;
  autoLocation: boolean;
  manualLocation?: LocationCoords;
  calculationMethod: CalculationMethod;
  timeFormat: TimeFormat;
}

export interface AppStats {
  totalDhikrCount: number;
  prayersTracked: number;
}
