import React from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { t } from '../localization';
import { getTheme } from '../styles/theme';
import { CountdownTimer } from '../components/CountdownTimer';
import { PrayerTimesCard } from '../components/PrayerTimesCard';
import { getNextPrayer } from '../utils/time';

export const PrayerTimesScreen = () => {
  const { settings, prayerData, currentLocation, refreshPrayerData, loading, markPrayerTracked } = useApp();
  const theme = getTheme(settings.theme);

  if (!prayerData) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}> 
        <Text style={{ color: theme.text }}>{t(settings.language, 'loading')}</Text>
      </View>
    );
  }

  const nextPrayer = getNextPrayer(prayerData.today.timings);

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={refreshPrayerData} />}
    >
      <Text style={[styles.title, { color: theme.text }]}>{t(settings.language, 'prayerTimes')}</Text>
      <Text style={[styles.location, { color: theme.muted }]}>
        {t(settings.language, 'location')}: {currentLocation ? `${currentLocation.latitude.toFixed(2)}, ${currentLocation.longitude.toFixed(2)}` : '--'}
      </Text>

      <View style={[styles.hero, { backgroundColor: theme.surface, borderColor: theme.border }]}> 
        <Text style={[styles.heroLabel, { color: theme.muted }]}>{t(settings.language, 'nextPrayer')}</Text>
        <Text style={[styles.heroPrayer, { color: theme.text }]}>{nextPrayer.prayer} • {nextPrayer.time}</Text>
        <CountdownTimer targetTime={nextPrayer.time} color={theme.primary} />
      </View>

      <PrayerTimesCard
        timings={prayerData.today.timings}
        timeFormat={settings.timeFormat}
        colors={theme}
        onTrackPrayer={markPrayerTracked}
      />

      <Text style={[styles.subtitle, { color: theme.text }]}>Next 7 Days</Text>
      {prayerData.next7Days.map((day) => (
        <View key={day.date} style={[styles.dayCard, { backgroundColor: theme.surface, borderColor: theme.border }]}> 
          <Text style={[styles.dayDate, { color: theme.text }]}>{day.date}</Text>
          <Text style={[styles.dayHijri, { color: theme.muted }]}>{day.hijriDate}</Text>
          <Text style={{ color: theme.muted }}>Fajr {day.timings.Fajr} • Dhuhr {day.timings.Dhuhr} • Maghrib {day.timings.Maghrib}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    padding: 16,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  location: {
    fontSize: 14,
  },
  hero: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    gap: 6,
  },
  heroLabel: {
    fontSize: 14,
  },
  heroPrayer: {
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 18,
    fontWeight: '700',
  },
  dayCard: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  dayDate: {
    fontSize: 16,
    fontWeight: '600',
  },
  dayHijri: {
    fontSize: 14,
  },
});
