import AsyncStorage from '@react-native-async-storage/async-storage';

// Set this in your .env as EXPO_PUBLIC_API_URL, e.g.:
//   EXPO_PUBLIC_API_URL=http://192.168.1.23:4000   (local dev, use your LAN IP)
//   EXPO_PUBLIC_API_URL=https://okinawa-coffee-api.up.railway.app   (deployed)
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4000';

const TOKEN_KEY = 'okinawa_auth_token';

export async function getToken() {
  return AsyncStorage.getItem(TOKEN_KEY);
}

export async function setToken(token) {
  if (token) await AsyncStorage.setItem(TOKEN_KEY, token);
  else await AsyncStorage.removeItem(TOKEN_KEY);
}

/**
 * Thin fetch wrapper: prefixes the API URL, attaches the bearer token if present,
 * parses JSON, and throws a normal Error with a readable message on failure.
 */
export async function apiFetch(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (auth) {
    const token = await getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (networkErr) {
    throw new Error(
      `Could not reach the Okinawa Coffee server. Check EXPO_PUBLIC_API_URL and that the backend is running.`
    );
  }

  const isJson = response.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    throw new Error(data?.error || `Request failed (${response.status})`);
  }

  return data;
}
