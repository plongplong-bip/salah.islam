import React from 'react';
import { Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { Ayah } from '../types';

interface Props {
  ayah: Ayah;
  bookmarked: boolean;
  colors: { surface: string; border: string; text: string; muted: string; primary: string };
  onToggleBookmark: () => void;
}

export const AyahCard = ({ ayah, bookmarked, colors, onToggleBookmark }: Props) => (
  <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
    <Text style={[styles.arabic, { color: colors.text }]}>{ayah.text}</Text>
    <Text style={[styles.translation, { color: colors.muted }]}>{ayah.translation}</Text>
    <View style={styles.row}>
      <Pressable onPress={onToggleBookmark}>
        <Text style={[styles.action, { color: colors.primary }]}>{bookmarked ? '★ Saved' : '☆ Save'}</Text>
      </Pressable>
      <Pressable onPress={() => Share.share({ message: `${ayah.text}\n${ayah.translation}` })}>
        <Text style={[styles.action, { color: colors.primary }]}>Share</Text>
      </Pressable>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 10,
  },
  arabic: {
    textAlign: 'right',
    fontSize: 22,
    lineHeight: 40,
  },
  translation: {
    fontSize: 15,
    lineHeight: 22,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  action: {
    fontSize: 14,
    fontWeight: '700',
  },
});
