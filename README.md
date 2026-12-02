# WhadooNotes

A mobile note-taking and task management app built with **React Native + Expo (SDK 47)**, Redux Toolkit + `redux-persist`, and React Navigation, backed by [WhadooNotes-rest-api](https://github.com/maybeenang/WhadooNotes-rest-api).

## Features

- Authentication flow UI (Welcome, Sign Up, Email OTP Verification, Sign In, Reset Password screen UI)
- Dual Notes & Todos workspace using `@shopify/flash-list` (`MasonryFlashList`)
- Persistent auth & theme state with `redux-persist` + `AsyncStorage`
- Light/Dark mode theme toggle and flat SVG illustrations (`react-native-svg`)
- Centralized API endpoint configuration via `src/config/api.js` (`EXPO_PUBLIC_API_URL`)

## Tech Stack

- React Native 0.70.5 + Expo SDK 47
- Redux Toolkit + `react-redux` + `redux-persist`
- React Navigation (stack + bottom tabs)
- Axios HTTP client
- `react-native-svg`

## Prerequisites

- Node.js
- Expo CLI (or `npx expo`)
- Android/iOS emulator, or Expo Go on a physical device
- Running instance of `WhadooNotes-rest-api`

## Installation & Configuration

```bash
npm install
cp .env.example .env
```

Set `EXPO_PUBLIC_API_URL` in `.env` (or environment) to your running REST API URL (defaults to `http://localhost:3000`).

## Running

```bash
npm start      # Expo dev server
npm run android
npm run ios
npm run web
```

## Project Structure

```
├── App.js                 # Root Redux/Persist provider & navigation entrypoint
├── app.json               # Expo configuration
├── src/
│   ├── RootNavigation.js  # Auth & Home stack navigator
│   ├── config/api.js      # Centralized REST API base URL
│   ├── assets/            # Inter fonts and flat SVG illustrations
│   ├── redux/             # Store and auth/notes/todo/theme slices
│   ├── screens/           # Auth screens and Notes/Todos/Settings tabs
│   └── styles/            # StyleSheet themes and screen styles
└── package.json
```

## License

The package is marked `private`; no open source license is declared.
