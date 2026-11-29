# WhadooNotes

A mobile note-taking app built with **React Native + Expo**, using Redux Toolkit for state management and React Navigation for navigation.

## Features

- Authentication screens (Sign In, Sign Up, Forgot/Reset Password, OTP), see screen assets in `src/assets/flatImage/`
- Note management with FlashList for high performance lists
- Dark mode support (WelcomeDark/LogoDark assets)
- Persistent state with `redux-persist` + `async-storage`

## Tech Stack

- React Native 0.70.5 + Expo SDK 47
- Redux Toolkit + react-redux + redux-persist
- React Navigation (stack + bottom tabs)
- Axios HTTP client
- react-native-svg (flat icons and illustrations)

## Prerequisites

- Node.js
- Expo CLI (or use `npx`)
- Android/iOS emulator, or the Expo Go app on a physical device

## Installation

```bash
npm install
```

## Running

```bash
npm start      # Expo dev server
npm run android
npm run ios
npm run web
```

## Project Structure

```
├── App.js                 # Entry point
├── app.json               # Expo configuration
├── src/
│   ├── RootNavigation.js  # Main navigator
│   ├── assets/            # Inter fonts and flat SVG illustrations
│   └── (screens, store, etc.)
└── package.json
```

## License

The package is marked `private`; no open source license is declared.
