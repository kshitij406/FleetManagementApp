import Constants from 'expo-constants';

const apiBaseUrl =
  process.env.EXPO_PUBLIC_API_BASE_URL ?? Constants.expoConfig?.extra?.apiBaseUrl;

if (!apiBaseUrl) {
  throw new Error('Missing API base URL. Set EXPO_PUBLIC_API_BASE_URL in .env (see .env.example).');
}

export const API_BASE_URL: string = apiBaseUrl;
