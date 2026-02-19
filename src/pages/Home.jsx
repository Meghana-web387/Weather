import { useState, useCallback } from 'react';
import DigitalClock from '../components/DigitalClock';
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import LocationMap from '../components/LocationMap';
import ForecastStrip from '../components/ForecastStrip';

export default function Home() {
  const [locationQuery, setLocationQuery] = useState('Bengaluru');
  const [coords, setCoords] = useState({ lat: null, lon: null, name: null });

  const handleWeatherData = useCallback((data) => {
    if (data?.location) {
      setCoords({
        lat: data.location.lat,
        lon: data.location.lon,
        name: data.location.name,
      });
    }
  }, []);

  return (
    <div className="page home-page">
      <header className="home-header">
        <div className="home-header-top">
          <h1>Weather</h1>
          <SearchBar
            onSelect={setLocationQuery}
            placeholder="Search city or place…"
          />
        </div>
        <div className="home-clock">
          <DigitalClock />
        </div>
      </header>
      <main className="home-main">
        <ForecastStrip locationQuery={locationQuery || 'Bengaluru'} />
        <CurrentWeather locationQuery={locationQuery || 'Bengaluru'} onData={handleWeatherData} />
        <LocationMap lat={coords.lat} lon={coords.lon} name={coords.name} />
      </main>
    </div>
  );
}
