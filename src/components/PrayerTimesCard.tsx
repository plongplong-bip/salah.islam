import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PrayerTimings, TimeFormat } from '../types';
import { PRAYER_ORDER } from '../utils/constants';
import { formatTime } from '../utils/time';

interface Props {
  timings: PrayerTimings;
  timeFormat: TimeFormat;
  colors: { surface: string; text: string; muted: string; border: string; primary: string };
  onTrackPrayer: () => void;
}

export const PrayerTimesCard = ({ timings, timeFormat, colors, onTrackPrayer }: Props) => (
  <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
    {PRAYER_ORDER.map((name) => (
      <View key={name} style={styles.row}>
        <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
        <Text style={[styles.time, { color: colors.primary }]}>{formatTime(timings[name], timeFormat)}</Text>
      </View>
    ))}
    <Pressable style={[styles.button, { backgroundColor: colors.primary }]} onPress={onTrackPrayer}>
      <Text style={styles.buttonText}>+ Track prayer</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  time: {
    fontSize: 16,
    fontWeight: '700',
  },
  button: {
    marginTop: 8,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
