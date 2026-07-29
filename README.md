# Salah Islam

Salah Islam is a React Native + TypeScript mobile app (Expo) for daily Islamic worship support.

## Implemented Features

- Prayer times (Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha) using Aladhan API
- Next prayer highlight with live countdown timer
- 7-day prayer schedule
- Calculation methods: Jafari, Karachi, MWL, UOIF, ISNA
- Auto-location (Expo Location) + manual latitude/longitude override
- 12h / 24h time format
- Qibla direction and distance to Mecca with live compass updates (Expo Sensors)
- Quran browsing (Surah list + verses), translation switching by app language
- Verse bookmarks and sharing
- Dhikr collection with categories, counters, and sharing
- Islamic calendar card with key upcoming events
- App settings: language, theme, notifications, location, method, time format
- 8 languages: English, Russian, Uzbek, Tajik, Kyrgyz, French, Spanish, German
- Light and dark themes
- Local persistence with AsyncStorage (settings, prayer cache, bookmarks, stats)
- Prayer notifications (Expo Notifications)
- Basic app statistics and cross-feature search (bookmarks + dhikr)

## Tech Stack

- Expo + React Native
- TypeScript
- React Navigation (bottom tabs)
- Context API for global state

## Project Structure

- `src/screens` — main app screens
- `src/components` — reusable UI
- `src/services` — API calls and device integrations
- `src/utils` — constants and helpers
- `src/types` — TypeScript models
- `src/context` — global app state
- `src/styles` — theming
- `src/localization` — translations

## Run Locally

```bash
npm install
npm run start
```

Use Expo Go or Android/iOS simulator to run.
