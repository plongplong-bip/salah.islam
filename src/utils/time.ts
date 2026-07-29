import { PrayerTimings } from '../types';
import { PRAYER_ORDER } from './constants';

const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

export const formatTime = (time: string, format: '12h' | '24h') => {
  if (format === '24h') {
    return time;
  }

  const [h, m] = time.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hours12 = h % 12 || 12;
  return `${hours12}:${m.toString().padStart(2, '0')} ${suffix}`;
};

export const getNextPrayer = (timings: PrayerTimings) => {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  for (const prayer of PRAYER_ORDER) {
    const minutes = toMinutes(timings[prayer]);
    if (minutes > currentMinutes) {
      return { prayer, time: timings[prayer] };
    }
  }

  return { prayer: 'Fajr', time: timings.Fajr };
};

export const getCountdownText = (time: string) => {
  const now = new Date();
  const target = new Date();
  const [h, m] = time.split(':').map(Number);
  target.setHours(h, m, 0, 0);

  if (target <= now) {
    target.setDate(target.getDate() + 1);
  }

  const diff = target.getTime() - now.getTime();
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  return `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};
