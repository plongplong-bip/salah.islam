import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { Magnetometer } from 'expo-sensors';
import { useApp } from '../context/AppContext';
import { t } from '../localization';
import { getTheme } from '../styles/theme';
import { calculateQibla } from '../services/qiblaService';
import { QiblaCompass } from '../components/QiblaCompass';

const toHeading = ({ x, y }: { x: number; y: number }) => {
  let angle = Math.atan2(y, x) * (180 / Math.PI);
  if (angle < 0) {
    angle += 360;
  }
  return angle;
};

export const QiblaScreen = () => {
  const { settings, currentLocation } = useApp();
  const theme = getTheme(settings.theme);
  const [heading, setHeading] = useState(0);

  useEffect(() => {
    Magnetometer.setUpdateInterval(500);
    const sub = Magnetometer.addListener((value) => {
      setHeading(toHeading(value));
    });

    return () => sub.remove();
  }, []);

  if (!currentLocation) {
    return (
      <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={styles.center}>
        <Text style={{ color: theme.text }}>{t(settings.language, 'loading')}</Text>
      </ScrollView>
    );
  }

  const qiblaData = calculateQibla(currentLocation.latitude, currentLocation.longitude);

  return (
    <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>{t(settings.language, 'qibla')}</Text>
      <QiblaCompass heading={heading} qiblaDirection={qiblaData.direction} colors={theme} />
      <Text style={[styles.meta, { color: theme.muted }]}>Distance to Mecca: {qiblaData.distanceKm} km</Text>
      <Text style={[styles.meta, { color: theme.muted }]}>Real-time updates enabled</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  center: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  meta: {
    fontSize: 15,
  },
});
