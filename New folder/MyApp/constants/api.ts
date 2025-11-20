import Constants from 'expo-constants';
import { Platform } from 'react-native';

let printedBase = false;

export function getApiBaseUrl(): string {
  const envUrl = (process as any)?.env?.EXPO_PUBLIC_API_BASE_URL as string | undefined;
  const url = envUrl || ((Constants?.expoConfig as any)?.extra?.apiBaseUrl as string | undefined);
  // If running on device and url is localhost, require explicit override
  if (url && url.includes('localhost') && Platform.OS !== 'web') {
    return url; // advise user to set EXPO_PUBLIC_API_BASE_URL or extra.apiBaseUrl to LAN IP
  }
  return url || 'http://localhost:4000';
}

export async function apiFetch(path: string, options: RequestInit = {}) {
  const base = getApiBaseUrl();
  if (!printedBase) {
    try { console.log('[API] base:', base); } catch {}
    printedBase = true;
  }
  const url = `${base}${path}`;
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), 15000);
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    signal: controller.signal,
    ...options,
  });
  clearTimeout(id);
  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const data = await res.json();
      message = data?.error || message;
    } catch {}
    throw new Error(`${message} @ ${url}`);
  }
  return res.json();
}


