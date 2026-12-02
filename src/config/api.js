export const API_BASE_URL = (
  (typeof process !== "undefined" &&
    process.env &&
    process.env.EXPO_PUBLIC_API_URL) ||
  "http://localhost:3000"
).replace(/\/+$/, "");
