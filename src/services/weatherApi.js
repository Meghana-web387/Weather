const BASE = 'https://api.weatherapi.com/v1';
const KEY = import.meta.env.VITE_WEATHER_API_KEY || '';

const PLACEHOLDER = 'PASTE_YOUR_NEW_WEATHERAPI_KEY_HERE';
function getKey() {
  const k = (KEY || '').trim();
  if (!k || k === PLACEHOLDER) {
    throw new Error('Missing API key. Add your WeatherAPI key to .env as VITE_WEATHER_API_KEY=your_key');
  }
  return k;
}

function buildUrl(path, params = {}) {
  const search = new URLSearchParams({ key: getKey(), ...params });
  return `${BASE}${path}?${search.toString()}`;
}

export function isApiKeyConfigured() {
  const k = (KEY || '').trim();
  return k && k !== PLACEHOLDER;
}

async function handleResponse(res) {
  const text = await res.text();
  if (res.ok) return text ? JSON.parse(text) : {};
  let msg = text;
  try {
    const err = JSON.parse(text);
    if (err?.error?.code === 2008) msg = 'API key has been disabled. Add a new key in .env (VITE_WEATHER_API_KEY).';
    else if (err?.error?.code === 2006) msg = 'Invalid API key. Check your key in .env.';
    else if (err?.error?.code === 2009) msg = 'Your plan does not include Weather History. Upgrade at weatherapi.com.';
    else if (err?.error?.message) msg = err.error.message;
  } catch (_) {}
  throw new Error(msg);
}

export async function getCurrentWeather(q = 'auto:ip') {
  const res = await fetch(buildUrl('/current.json', { q, aqi: 'yes' }));
  return handleResponse(res);
}

export async function getForecast(q, days = 7) {
  const res = await fetch(buildUrl('/forecast.json', { q, days, aqi: 'yes', alerts: 'yes' }));
  return handleResponse(res);
}

export async function getHistory(q, dt) {
  const res = await fetch(buildUrl('/history.json', { q, dt }));
  return handleResponse(res);
}

export async function searchLocations(q) {
  if (!q?.trim()) return [];
  try {
    const res = await fetch(buildUrl('/search.json', { q }));
    const data = await handleResponse(res);
    return Array.isArray(data) ? data : [];
  } catch (_) {
    return [];
  }
}
