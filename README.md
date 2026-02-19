# Weather Application (React)

A React front-end weather app that uses [WeatherAPI.com](https://www.weatherapi.com/) to show current weather, history, forecasts, and location maps.

## Features

- **Current weather** – By location (search or IP-based).
- **Digital clock** – Live date and time on the main screen.
- **Weather history** – Pick a date and see past weather for a location.
- **History graphs** – Temperature, feels-like, and humidity over 24 hours (Recharts).
- **Location map** – OpenStreetMap embed for the selected location.
- **3-day forecast** – Short forecast strip on the home page.
- **Search** – Autocomplete search for cities/places (WeatherAPI Search).

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. API key is already set in `.env`:
   ```
   VITE_WEATHER_API_KEY=cfed248f3bee49118c042528261902
   ```

3. Run the app:
   ```bash
   npm run dev
   ```

4. Open the URL shown (e.g. `http://localhost:5173`).

## Scripts

- `npm run dev` – Start dev server.
- `npm run build` – Production build.
- `npm run preview` – Preview production build locally.

## Tech

- React 19 + Vite 7
- React Router
- Recharts (history graphs)
- WeatherAPI.com (current, forecast, history, search)
