import * as Notifications from 'expo-notifications';
import { PrayerTimings } from '../types';
import { PRAYER_ORDER } from '../utils/constants';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const toDate = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  const d = new Date();
  d.setHours(hours, minutes, 0, 0);
  return d;
};

export const setupNotifications = async () => {
  const permissions = await Notifications.getPermissionsAsync();
  if (!permissions.granted) {
    await Notifications.requestPermissionsAsync();
  }
};

export const schedulePrayerNotifications = async (timings: PrayerTimings) => {
  await Notifications.cancelAllScheduledNotificationsAsync();

  for (const prayer of PRAYER_ORDER) {
    const triggerDate = toDate(timings[prayer]);
    if (triggerDate > new Date()) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: `${prayer} time`,
          body: 'It is time for Salah',
        },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: triggerDate },
      });
    }
  }
};
