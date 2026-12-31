# Natyam — Bharatanatyam Learning & Practice App

**Natyam** is a cross-platform mobile application built with **React Native (Expo SDK 58, JavaScript & JSX)** that supports Bharatanatyam students in daily riyaz, adavu audio practice, Carnatic song lyric/translation study, and course tracking.

## Problem Statement & Objectives
- **Problem**: Classical dance students often rely on scattered audio clips, PDF lyric sheets, and separate messaging apps to track adavu speeds, song meanings, and class schedules.
- **Objectives**:
  1. Provide an audio-only **Adavu Library** and **Practice Mode** with 13 multi-speed recordings and automatic repetition playback.
  2. Provide a searchable **Song Explorer** with Carnatic lyrics, English translations, ragas (Arohanam/Avarohanam), and talas.
  3. Streamline student onboarding, course enrollment, practice streak tracking, and studio preferences in a cohesive mobile UI.
- **Intended Users**: Bharatanatyam students (Beginner, Intermediate, and Arangetram Prep) and dance academy learners.

## Key Features & Syllabus Coverage
- **JavaScript, JSX & Validation**: Login validation, input error handling, dynamic state calculations, and custom props-driven components (`NatyamInput`, `NatyamButton`, `StatBadge`, `NatyamHeader`, `AdavuAudioPlayer`).
- **Styling & Flexbox**: Warm cream-and-maroon palette (`src/theme/theme.js`), `StyleSheet.create()`, `flexDirection`, `justifyContent`, `alignItems`, and `flexWrap`.
- **Interactive Controls**: `Pressable`, `TextInput` (`onChangeText`), `Switch` (`onValueChange`), and cross-platform `Alert` dialogs (`src/utils/alerts.js`).
- **Third-Party Libraries**:
  - `react-native-paper` (`Card`, `TextInput`, `Button`, `RadioButton`, `Checkbox`, `ActivityIndicator`) on the **Student Registration** screen.
  - `expo-audio` (`useAudioPlayer`, `useAudioPlayerStatus`) for 13 bundled `.m4a` adavu audio tracks (`assets/audio/adavu_01.m4a` – `adavu_13.m4a`) with `1–10`x repetition playback.
- **Nested Navigation**: Root Stack (`Splash` → `Login` → `StudentRegistration` → `MainTabs`) + 5-tab Bottom Tab Navigator (`Home`, `Library`, `Practice`, `Songs`, `Profile`) wrapping nested Stack Navigators (`HomeStack`, `LibraryStack`, `SongsStack`, `ProfileStack`).
- **Async / REST API & Lifecycle Hooks**: `useEffect` and `async/await` `fetch()` calls with `AbortController` timeouts and offline fallback (`src/services/natyamApi.js`).

## Project Structure
```text
natyam-app/
├── App.js
├── assets/audio/          # 13 adavu recordings (adavu_01.m4a - adavu_13.m4a)
└── src/
    ├── components/        # NatyamInput, NatyamButton, NatyamHeader, StatBadge, AdavuAudioPlayer
    ├── context/           # AppContext (student profile, streak, favorites, courses, settings)
    ├── data/              # ADAVUS (13 audio tracks), SONGS (lyrics + translations), COURSES
    ├── navigation/        # AppNavigator (Root Stack + Bottom Tabs + Nested Stacks)
    ├── screens/           # Splash, Login, StudentRegistration, Home, AdavuLibrary/Detail, PracticeMode, SongLibrary/Detail, Courses, StudentDetails, Settings, Profile
    ├── services/          # natyamApi (async REST fetch + offline fallback)
    ├── theme/             # COLORS, SPACING, RADIUS, natyamPaperTheme
    └── utils/             # Cross-platform Alert helper
```

## Run Locally
```bash
npm install
npx expo start --android   # Android Emulator / Expo Go
npx expo start --web       # Web Browser Preview
```
