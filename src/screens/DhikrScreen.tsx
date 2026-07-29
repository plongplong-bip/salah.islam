import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { getTheme } from '../styles/theme';
import { t } from '../localization';
import { DhikrCard } from '../components/DhikrCard';

export const DhikrScreen = () => {
  const { settings, dhikrItems, incrementDhikr, dhikrCounts } = useApp();
  const theme = getTheme(settings.theme);
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => dhikrItems.filter((item) => `${item.category} ${item.translation}`.toLowerCase().includes(query.toLowerCase())),
    [dhikrItems, query],
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}> 
      <Text style={[styles.title, { color: theme.text }]}>{t(settings.language, 'dhikr')}</Text>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder={t(settings.language, 'search')}
        placeholderTextColor={theme.muted}
        style={[styles.search, { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border }]}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <DhikrCard
            item={item}
            currentCount={dhikrCounts[item.id] ?? 0}
            colors={theme}
            onIncrement={() => incrementDhikr(item.id)}
          />
        )}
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
});
