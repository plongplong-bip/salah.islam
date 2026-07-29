import React, { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import * as Location from 'expo-location';
import {
  AppSettings,
  AppStats,
  Ayah,
  DhikrItem,
  LocationCoords,
  PrayerData,
  Surah,
} from '../types';
import { fetchPrayerTimes } from '../services/aladhanService';
import { fetchSurahAyahs, fetchSurahs } from '../services/quranService';
import { storage, STORAGE_KEYS } from '../services/storageService';
import { schedulePrayerNotifications, setupNotifications } from '../services/notificationService';
import { DHIKR_ITEMS } from '../utils/constants';

interface AppContextValue {
  settings: AppSettings;
  prayerData: PrayerData | null;
  currentLocation: LocationCoords | null;
  surahs: Surah[];
  selectedSurahAyahs: Ayah[];
  loading: boolean;
  bookmarks: Ayah[];
  dhikrItems: DhikrItem[];
  dhikrCounts: Record<string, number>;
  stats: AppStats;
  refreshPrayerData: () => Promise<void>;
  selectSurah: (surahNumber: number) => Promise<void>;
  updateSettings: (changes: Partial<AppSettings>) => Promise<void>;
  toggleBookmark: (ayah: Ayah) => Promise<void>;
  incrementDhikr: (id: string) => Promise<void>;
  markPrayerTracked: () => Promise<void>;
}

const defaultSettings: AppSettings = {
  language: 'en',
  theme: 'light',
  notificationsEnabled: false,
  autoLocation: true,
  calculationMethod: 3,
  timeFormat: '24h',
};

const defaultStats: AppStats = {
  totalDhikrCount: 0,
  prayersTracked: 0,
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

const getLocation = async (settings: AppSettings): Promise<LocationCoords> => {
  if (!settings.autoLocation && settings.manualLocation) {
    return settings.manualLocation;
  }

  const permission = await Location.requestForegroundPermissionsAsync();
  if (permission.status !== 'granted') {
    if (settings.manualLocation) {
      return settings.manualLocation;
    }
    throw new Error('Location permission denied');
  }

  const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  };
};

export const AppProvider = ({ children }: PropsWithChildren) => {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [prayerData, setPrayerData] = useState<PrayerData | null>(null);
  const [currentLocation, setCurrentLocation] = useState<LocationCoords | null>(null);
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurahAyahs, setSelectedSurahAyahs] = useState<Ayah[]>([]);
  const [bookmarks, setBookmarks] = useState<Ayah[]>([]);
  const [dhikrCounts, setDhikrCounts] = useState<Record<string, number>>({});
  const [stats, setStats] = useState<AppStats>(defaultStats);
  const [loading, setLoading] = useState(true);

  const refreshPrayerData = async (overrideSettings?: AppSettings) => {
    const effectiveSettings = overrideSettings ?? settings;
    try {
      const coords = await getLocation(effectiveSettings);
      setCurrentLocation(coords);
      const data = await fetchPrayerTimes(coords.latitude, coords.longitude, effectiveSettings.calculationMethod);
      setPrayerData(data);
      await storage.set(STORAGE_KEYS.prayerData, data);
      if (effectiveSettings.notificationsEnabled) {
        await schedulePrayerNotifications(data.today.timings);
      }
    } catch {
      const cached = await storage.get<PrayerData>(STORAGE_KEYS.prayerData);
      if (cached) {
        setPrayerData(cached);
      }
    }
  };

  const selectSurah = async (surahNumber: number) => {
    const ayahs = await fetchSurahAyahs(surahNumber, settings.language);
    setSelectedSurahAyahs(ayahs);
  };

  const updateSettings = async (changes: Partial<AppSettings>) => {
    const next = { ...settings, ...changes };
    setSettings(next);
    await storage.set(STORAGE_KEYS.settings, next);

    if (changes.notificationsEnabled) {
      await setupNotifications();
    }

    if (changes.language || changes.calculationMethod || changes.autoLocation || changes.manualLocation) {
      await refreshPrayerData(next);
    }
  };

  const toggleBookmark = async (ayah: Ayah) => {
    const exists = bookmarks.some((a) => a.number === ayah.number && a.surahNumber === ayah.surahNumber);
    const next = exists
      ? bookmarks.filter((a) => !(a.number === ayah.number && a.surahNumber === ayah.surahNumber))
      : [...bookmarks, ayah];

    setBookmarks(next);
    await storage.set(STORAGE_KEYS.bookmarks, next);
  };

  const incrementDhikr = async (id: string) => {
    const nextCounts = { ...dhikrCounts, [id]: (dhikrCounts[id] ?? 0) + 1 };
    const nextStats = { ...stats, totalDhikrCount: stats.totalDhikrCount + 1 };
    setDhikrCounts(nextCounts);
    setStats(nextStats);
    await storage.set(STORAGE_KEYS.dhikrCounts, nextCounts);
    await storage.set(STORAGE_KEYS.stats, nextStats);
  };

  const markPrayerTracked = async () => {
    const nextStats = { ...stats, prayersTracked: stats.prayersTracked + 1 };
    setStats(nextStats);
    await storage.set(STORAGE_KEYS.stats, nextStats);
  };

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const [savedSettings, savedBookmarks, savedStats, savedDhikrCounts] = await Promise.all([
          storage.get<AppSettings>(STORAGE_KEYS.settings),
          storage.get<Ayah[]>(STORAGE_KEYS.bookmarks),
          storage.get<AppStats>(STORAGE_KEYS.stats),
          storage.get<Record<string, number>>(STORAGE_KEYS.dhikrCounts),
        ]);

        const nextSettings = savedSettings ?? defaultSettings;
        setSettings(nextSettings);
        setBookmarks(savedBookmarks ?? []);
        setStats(savedStats ?? defaultStats);
        setDhikrCounts(savedDhikrCounts ?? {});

        const surahList = await fetchSurahs();
        setSurahs(surahList);

        if (nextSettings.notificationsEnabled) {
          await setupNotifications();
        }

        await refreshPrayerData(nextSettings);
      } finally {
        setLoading(false);
      }
    };

    void bootstrap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      settings,
      prayerData,
      currentLocation,
      surahs,
      selectedSurahAyahs,
      loading,
      bookmarks,
      dhikrItems: DHIKR_ITEMS,
      dhikrCounts,
      stats,
      refreshPrayerData,
      selectSurah,
      updateSettings,
      toggleBookmark,
      incrementDhikr,
      markPrayerTracked,
    }),
    [
      settings,
      prayerData,
      currentLocation,
      surahs,
      selectedSurahAyahs,
      loading,
      bookmarks,
      dhikrCounts,
      stats,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
