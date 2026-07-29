import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { t } from '../localization';
import { getTheme } from '../styles/theme';
import { AyahCard } from '../components/AyahCard';

export const QuranScreen = () => {
  const { settings, surahs, selectedSurahAyahs, selectSurah, bookmarks, toggleBookmark } = useApp();
  const theme = getTheme(settings.theme);
  const [query, setQuery] = useState('');

  const filteredSurahs = useMemo(
    () => surahs.filter((s) => `${s.number} ${s.englishName} ${s.name}`.toLowerCase().includes(query.toLowerCase())),
    [query, surahs],
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}> 
      <Text style={[styles.title, { color: theme.text }]}>{t(settings.language, 'quran')}</Text>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder={t(settings.language, 'search')}
        placeholderTextColor={theme.muted}
        style={[styles.search, { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border }]}
      />

      <FlatList
        data={selectedSurahAyahs.length > 0 ? selectedSurahAyahs : filteredSurahs}
        keyExtractor={(item: any) => (item.surahNumber ? `a-${item.surahNumber}-${item.number}` : `s-${item.number}`)}
        renderItem={({ item }: any) => {
          if ('surahNumber' in item) {
            const isBookmarked = bookmarks.some(
              (b) => b.surahNumber === item.surahNumber && b.number === item.number,
            );
            return (
              <AyahCard
                ayah={item}
                bookmarked={isBookmarked}
                colors={theme}
                onToggleBookmark={() => toggleBookmark(item)}
              />
            );
          }

          return (
            <Pressable
              style={[styles.surahRow, { backgroundColor: theme.surface, borderColor: theme.border }]}
              onPress={() => selectSurah(item.number)}
            >
              <Text style={[styles.surahName, { color: theme.text }]}>
                {item.number}. {item.englishName}
              </Text>
              <Text style={{ color: theme.muted }}>{item.name}</Text>
            </Pressable>
          );
        }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  search: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  surahRow: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  surahName: {
    fontSize: 16,
    fontWeight: '700',
  },
});
