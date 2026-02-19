import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import WeatherHistory from '../components/WeatherHistory';

export default function History() {
  const [locationQuery, setLocationQuery] = useState('auto:ip');

  return (
    <div className="page history-page">
      <header className="history-header">
        <h1>Weather history</h1>
        <SearchBar
          onSelect={setLocationQuery}
          placeholder="Search location for history…"
        />
      </header>
      <main className="history-main">
        <WeatherHistory locationQuery={locationQuery} />
      </main>
    </div>
  );
}
