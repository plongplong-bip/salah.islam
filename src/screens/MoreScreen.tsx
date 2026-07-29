import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { t } from '../localization';
import { getTheme } from '../styles/theme';
import { CALCULATION_METHODS, ISLAMIC_EVENTS } from '../utils/constants';
import { Language, ThemeMode, TimeFormat } from '../types';

const LANGUAGES: Language[] = ['en', 'ru', 'uz', 'tg', 'ky', 'fr', 'es', 'de'];

export const MoreScreen = () => {
  const { settings, updateSettings, stats, prayerData, bookmarks, dhikrItems } = useApp();
  const theme = getTheme(settings.theme);
  const [latInput, setLatInput] = useState(settings.manualLocation?.latitude?.toString() ?? '');
  const [lonInput, setLonInput] = useState(settings.manualLocation?.longitude?.toString() ?? '');
  const [globalSearch, setGlobalSearch] = useState('');

  const upcomingEvents = useMemo(() => {
    if (!prayerData?.today.hijriDate) {
      return ISLAMIC_EVENTS;
    }
    return ISLAMIC_EVENTS;
  }, [prayerData?.today.hijriDate]);

  const searchResults = useMemo(() => {
    const q = globalSearch.toLowerCase();
    if (!q) {
      return [];
    }

    return [
      ...bookmarks.filter((b) => `${b.text} ${b.translation}`.toLowerCase().includes(q)).map((b) => `Quran: ${b.translation}`),
      ...dhikrItems.filter((d) => `${d.translation} ${d.category}`.toLowerCase().includes(q)).map((d) => `Dhikr: ${d.translation}`),
    ].slice(0, 6);
  }, [globalSearch, bookmarks, dhikrItems]);

  return (
    <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>{t(settings.language, 'more')}</Text>

      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}> 
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{t(settings.language, 'islamicCalendar')}</Text>
        <Text style={{ color: theme.muted }}>{prayerData?.today.hijriDate ?? '--'}</Text>
        <Text style={{ color: theme.muted }}>Gregorian: {prayerData?.today.date ?? '--'}</Text>
        <Text style={[styles.sectionTitle, { color: theme.text, marginTop: 8 }]}>{t(settings.language, 'upcomingEvents')}</Text>
        {upcomingEvents.map((event) => (
          <Text key={`${event.month}-${event.day}`} style={{ color: theme.muted }}>
            {event.day}/{event.month}: {event.name}
          </Text>
        ))}
      </View>

      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}> 
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{t(settings.language, 'settings')}</Text>

        <Text style={{ color: theme.muted }}>{t(settings.language, 'language')}</Text>
        <View style={styles.wrap}>
          {LANGUAGES.map((lang) => (
            <Pressable
              key={lang}
              style={[styles.pill, { borderColor: theme.border, backgroundColor: settings.language === lang ? theme.primary : 'transparent' }]}
              onPress={() => updateSettings({ language: lang })}
            >
              <Text style={{ color: settings.language === lang ? '#fff' : theme.text }}>{lang.toUpperCase()}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={{ color: theme.muted, marginTop: 10 }}>{t(settings.language, 'theme')}</Text>
        <View style={styles.wrap}>
          {(['light', 'dark'] as ThemeMode[]).map((mode) => (
            <Pressable
              key={mode}
              style={[styles.pill, { borderColor: theme.border, backgroundColor: settings.theme === mode ? theme.primary : 'transparent' }]}
              onPress={() => updateSettings({ theme: mode })}
            >
              <Text style={{ color: settings.theme === mode ? '#fff' : theme.text }}>{t(settings.language, mode)}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.row}>
          <Text style={{ color: theme.text }}>{t(settings.language, 'notifications')}</Text>
          <Switch value={settings.notificationsEnabled} onValueChange={(v) => updateSettings({ notificationsEnabled: v })} />
        </View>

        <View style={styles.row}>
          <Text style={{ color: theme.text }}>{t(settings.language, 'autoLocation')}</Text>
          <Switch value={settings.autoLocation} onValueChange={(v) => updateSettings({ autoLocation: v })} />
        </View>

        {!settings.autoLocation && (
          <>
            <TextInput
              placeholder={t(settings.language, 'latitude')}
              placeholderTextColor={theme.muted}
              keyboardType="numeric"
              value={latInput}
              onChangeText={setLatInput}
              style={[styles.input, { borderColor: theme.border, color: theme.text }]}
            />
            <TextInput
              placeholder={t(settings.language, 'longitude')}
              placeholderTextColor={theme.muted}
              keyboardType="numeric"
              value={lonInput}
              onChangeText={setLonInput}
              style={[styles.input, { borderColor: theme.border, color: theme.text }]}
            />
            <Pressable
              style={[styles.saveButton, { backgroundColor: theme.primary }]}
              onPress={() => {
                const latitude = Number(latInput);
                const longitude = Number(lonInput);
                if (!Number.isNaN(latitude) && !Number.isNaN(longitude)) {
                  void updateSettings({ manualLocation: { latitude, longitude } });
                }
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '700' }}>Save location</Text>
            </Pressable>
          </>
        )}

        <Text style={{ color: theme.muted, marginTop: 10 }}>{t(settings.language, 'calculationMethod')}</Text>
        <View style={styles.wrap}>
          {CALCULATION_METHODS.map((method) => (
            <Pressable
              key={method.value}
              style={[styles.pill, { borderColor: theme.border, backgroundColor: settings.calculationMethod === method.value ? theme.primary : 'transparent' }]}
              onPress={() => updateSettings({ calculationMethod: method.value })}
            >
              <Text style={{ color: settings.calculationMethod === method.value ? '#fff' : theme.text }}>{method.label}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={{ color: theme.muted, marginTop: 10 }}>{t(settings.language, 'timeFormat')}</Text>
        <View style={styles.wrap}>
          {(['12h', '24h'] as TimeFormat[]).map((format) => (
            <Pressable
              key={format}
              style={[styles.pill, { borderColor: theme.border, backgroundColor: settings.timeFormat === format ? theme.primary : 'transparent' }]}
              onPress={() => updateSettings({ timeFormat: format })}
            >
              <Text style={{ color: settings.timeFormat === format ? '#fff' : theme.text }}>{format}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}> 
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{t(settings.language, 'search')}</Text>
        <TextInput
          value={globalSearch}
          onChangeText={setGlobalSearch}
          placeholder={t(settings.language, 'search')}
          placeholderTextColor={theme.muted}
          style={[styles.input, { borderColor: theme.border, color: theme.text }]}
        />
        {searchResults.map((result, idx) => (
          <Text key={idx} style={{ color: theme.muted }}>{result}</Text>
        ))}
      </View>

      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}> 
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{t(settings.language, 'stats')}</Text>
        <Text style={{ color: theme.muted }}>{t(settings.language, 'prayersTracked')}: {stats.prayersTracked}</Text>
        <Text style={{ color: theme.muted }}>{t(settings.language, 'dhikrCount')}: {stats.totalDhikrCount}</Text>
        <Text style={{ color: theme.muted }}>{t(settings.language, 'bookmarks')}: {bookmarks.length}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  row: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
  },
  saveButton: {
    borderRadius: 10,
    alignItems: 'center',
    padding: 10,
  },
});
