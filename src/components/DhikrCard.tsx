import React from 'react';
import { Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { DhikrItem } from '../types';

interface Props {
  item: DhikrItem;
  currentCount: number;
  colors: { surface: string; border: string; text: string; muted: string; primary: string };
  onIncrement: () => void;
}

export const DhikrCard = ({ item, currentCount, colors, onIncrement }: Props) => (
  <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
    <Text style={[styles.category, { color: colors.primary }]}>{item.category}</Text>
    <Text style={[styles.arabic, { color: colors.text }]}>{item.text}</Text>
    <Text style={[styles.translation, { color: colors.muted }]}>{item.transliteration}</Text>
    <Text style={[styles.translation, { color: colors.muted }]}>{item.translation}</Text>
    <View style={styles.row}>
      <Pressable style={[styles.button, { backgroundColor: colors.primary }]} onPress={onIncrement}>
        <Text style={styles.buttonText}>{currentCount} / {item.targetCount}</Text>
      </Pressable>
      <Pressable onPress={() => Share.share({ message: `${item.text}\n${item.translation}` })}>
        <Text style={[styles.share, { color: colors.primary }]}>Share</Text>
      </Pressable>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  category: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  arabic: {
    fontSize: 24,
    lineHeight: 40,
    textAlign: 'right',
  },
  translation: {
    fontSize: 14,
  },
  row: {
    marginTop: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  button: {
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  share: {
    fontWeight: '700',
  },
});
