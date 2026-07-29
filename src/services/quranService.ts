import { Ayah, Language, Surah } from '../types';

const API = 'https://api.alquran.cloud/v1';

const translationMap: Record<Language, string> = {
  en: 'en.asad',
  ru: 'ru.kuliev',
  uz: 'uz.sodik',
  tg: 'en.asad',
  ky: 'en.asad',
  fr: 'fr.hamidullah',
  es: 'es.cortes',
  de: 'de.bubenheim',
};

export const fetchSurahs = async (): Promise<Surah[]> => {
  const response = await fetch(`${API}/surah`);
  if (!response.ok) {
    throw new Error('Failed to load Surahs');
  }

  const json = await response.json();
  return (json.data ?? []).map((s: any) => ({
    number: s.number,
    englishName: s.englishName,
    name: s.name,
    numberOfAyahs: s.numberOfAyahs,
    revelationType: s.revelationType,
  }));
};

export const fetchSurahAyahs = async (surahNumber: number, language: Language): Promise<Ayah[]> => {
  const translationEdition = translationMap[language] ?? 'en.asad';

  const [arabicRes, translationRes] = await Promise.all([
    fetch(`${API}/surah/${surahNumber}/quran-uthmani`),
    fetch(`${API}/surah/${surahNumber}/${translationEdition}`),
  ]);

  if (!arabicRes.ok || !translationRes.ok) {
    throw new Error('Failed to load Surah details');
  }

  const arabicJson = await arabicRes.json();
  const translationJson = await translationRes.json();
  const arabicAyahs = arabicJson.data?.ayahs ?? [];
  const translatedAyahs = translationJson.data?.ayahs ?? [];

  return arabicAyahs.map((ayah: any, index: number) => ({
    number: ayah.numberInSurah,
    text: ayah.text,
    translation: translatedAyahs[index]?.text ?? '',
    surahNumber,
  }));
};
