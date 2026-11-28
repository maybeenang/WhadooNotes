# WhadooNotes

Aplikasi mobile pencatat (notes app) berbasis **React Native + Expo**, dengan state management Redux Toolkit dan navigasi React Navigation.

## Fitur

- Autentikasi (Sign In, Sign Up, Forgot/Reset Password, OTP) — lihat aset layar di `src/assets/flatImage/`
- Manajemen catatan dengan FlashList (performa list tinggi)
- Support dark mode (aset WelcomeDark/LogoDark)
- State persisten dengan `redux-persist` + `async-storage`

## Teknologi

- React Native 0.70.5 + Expo SDK 47
- Redux Toolkit + react-redux + redux-persist
- React Navigation (stack + bottom tabs)
- Axios untuk HTTP client
- react-native-svg (ikon & ilustrasi flat)

## Prasyarat

- Node.js
- Expo CLI (`npm i -g expo-cli` atau gunakan `npx`)
- Emulator Android/iOS, atau aplikasi Expo Go di perangkat fisik

## Instalasi

```bash
npm install
```

## Menjalankan

```bash
npm start      # Expo dev server
npm run android
npm run ios
npm run web
```

## Struktur Proyek

```
├── App.js                 # Entry point
├── app.json               # Konfigurasi Expo
├── src/
│   ├── RootNavigation.js  # Navigator utama
│   ├── assets/            # Font Inter & ilustrasi SVG
│   └── (screens, store, dll.)
└── package.json
```

## Lisensi

Package bersifat `private` (tidak ada lisensi open source yang dideklarasikan).
