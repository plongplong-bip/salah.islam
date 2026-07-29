import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  heading: number;
  qiblaDirection: number;
  colors: { surface: string; border: string; text: string; muted: string; primary: string };
}

export const QiblaCompass = ({ heading, qiblaDirection, colors }: Props) => {
  const rotate = qiblaDirection - heading;

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
      <Text style={[styles.title, { color: colors.text }]}>Compass</Text>
      <View style={[styles.circle, { borderColor: colors.border }]}> 
        <View style={[styles.needle, { transform: [{ rotate: `${rotate}deg` }], backgroundColor: colors.primary }]} />
      </View>
      <Text style={[styles.info, { color: colors.muted }]}>Heading: {Math.round(heading)}°</Text>
      <Text style={[styles.info, { color: colors.text }]}>Qibla: {Math.round(qiblaDirection)}°</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  circle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  needle: {
    width: 6,
    height: 75,
    borderRadius: 8,
  },
  info: {
    fontSize: 15,
  },
});
