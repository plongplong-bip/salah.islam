import { DailyPrayerData, PrayerData } from '../types';

const API = 'https://api.aladhan.com/v1';

const normalizeTimings = (timings: Record<string, string>) => ({
  Fajr: cleanTime(timings.Fajr),
  Sunrise: cleanTime(timings.Sunrise),
  Dhuhr: cleanTime(timings.Dhuhr),
  Asr: cleanTime(timings.Asr),
  Maghrib: cleanTime(timings.Maghrib),
  Isha: cleanTime(timings.Isha),
});

const cleanTime = (value: string) => value?.split(' ')[0] ?? '00:00';

const mapDay = (item: any): DailyPrayerData => ({
  date: item.date.gregorian.date,
  hijriDate: `${item.date.hijri.day} ${item.date.hijri.month.en} ${item.date.hijri.year}`,
  timings: normalizeTimings(item.timings),
});

export const fetchPrayerTimes = async (
  latitude: number,
  longitude: number,
  method: number,
): Promise<PrayerData> => {
  const now = new Date();
  const calendarRes = await fetch(
    `${API}/calendar/${now.getFullYear()}/${now.getMonth() + 1}?latitude=${latitude}&longitude=${longitude}&method=${method}`,
  );

  if (!calendarRes.ok) {
    throw new Error('Failed to fetch prayer calendar');
  }

  const calendarJson = await calendarRes.json();
  const days = (calendarJson.data ?? []).map(mapDay) as DailyPrayerData[];
  const todayIndex = Math.max(0, now.getDate() - 1);
  const today = days[todayIndex];

  if (!today) {
    throw new Error('Prayer times unavailable');
  }

  const next7Days: DailyPrayerData[] = [];
  for (let i = 0; i < 7; i += 1) {
    const index = todayIndex + i;
    if (days[index]) {
      next7Days.push(days[index]);
    }
  }

  return { today, next7Days };
};
