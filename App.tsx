import React from 'react';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppProvider, useApp } from './src/context/AppContext';
import { PrayerTimesScreen } from './src/screens/PrayerTimesScreen';
import { QiblaScreen } from './src/screens/QiblaScreen';
import { QuranScreen } from './src/screens/QuranScreen';
import { DhikrScreen } from './src/screens/DhikrScreen';
import { MoreScreen } from './src/screens/MoreScreen';
import { getTheme } from './src/styles/theme';
import { t } from './src/localization';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  const { settings } = useApp();
  const palette = getTheme(settings.theme);

  return (
    <NavigationContainer
      theme={
        settings.theme === 'dark'
          ? {
              ...DarkTheme,
              colors: { ...DarkTheme.colors, background: palette.background, card: palette.surface, text: palette.text },
            }
          : {
              ...DefaultTheme,
              colors: {
                ...DefaultTheme.colors,
                background: palette.background,
                card: palette.surface,
                text: palette.text,
              },
            }
      }
    >
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: { backgroundColor: palette.surface, borderTopColor: palette.border },
          tabBarActiveTintColor: palette.primary,
          tabBarInactiveTintColor: palette.muted,
        }}
      >
        <Tab.Screen name="Prayer" component={PrayerTimesScreen} options={{ title: t(settings.language, 'prayerTimes') }} />
        <Tab.Screen name="Qibla" component={QiblaScreen} options={{ title: t(settings.language, 'qibla') }} />
        <Tab.Screen name="Quran" component={QuranScreen} options={{ title: t(settings.language, 'quran') }} />
        <Tab.Screen name="Dhikr" component={DhikrScreen} options={{ title: t(settings.language, 'dhikr') }} />
        <Tab.Screen name="More" component={MoreScreen} options={{ title: t(settings.language, 'more') }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppNavigator />
    </AppProvider>
  );
}
