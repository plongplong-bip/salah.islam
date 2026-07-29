import { DhikrItem } from '../types';

export const CALCULATION_METHODS = [
  { label: 'Jafari', value: 0 },
  { label: 'Karachi', value: 1 },
  { label: 'MWL', value: 3 },
  { label: 'UOIF', value: 12 },
  { label: 'ISNA', value: 2 },
] as const;

export const ISLAMIC_EVENTS = [
  { month: 9, day: 1, name: 'Ramadan Begins' },
  { month: 10, day: 1, name: 'Eid al-Fitr' },
  { month: 12, day: 9, name: 'Day of Arafah' },
  { month: 12, day: 10, name: 'Eid al-Adha' },
  { month: 1, day: 10, name: 'Ashura' },
];

export const DHIKR_ITEMS: DhikrItem[] = [
  {
    id: 'morning-1',
    category: 'morning_evening',
    text: 'سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ',
    transliteration: 'SubhanAllahi wa bihamdihi',
    translation: 'Glory and praise be to Allah',
    targetCount: 100,
  },
  {
    id: 'after-prayer-1',
    category: 'after_prayer',
    text: 'أَسْتَغْفِرُ ٱللَّٰهَ',
    transliteration: 'Astaghfirullah',
    translation: 'I seek Allah’s forgiveness',
    targetCount: 33,
  },
  {
    id: 'before-sleep-1',
    category: 'before_sleep',
    text: 'اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا',
    transliteration: 'Allahumma bismika amutu wa ahya',
    translation: 'O Allah, in Your name I die and I live',
    targetCount: 3,
  },
];

export const PRAYER_ORDER: (keyof import('../types').PrayerTimings)[] = [
  'Fajr',
  'Sunrise',
  'Dhuhr',
  'Asr',
  'Maghrib',
  'Isha',
];

export const KAABA_COORDS = {
  latitude: 21.4225,
  longitude: 39.8262,
};
