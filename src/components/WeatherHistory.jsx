import { useState, useEffect } from 'react';
import { getHistory } from '../services/weatherApi';
import HistoryGraph from './HistoryGraph';
import './WeatherHistory.css';

export default function WeatherHistory({ locationQuery }) {
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().slice(0, 10);
  });
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!locationQuery) return;
    setLoading(true);
    setError(null);
    getHistory(locationQuery, date)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [locationQuery, date]);

  const minDate = '2010-01-01';
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() - 1);
  const maxDateStr = maxDate.toISOString().slice(0, 10);

  const forecastday = data?.forecast?.forecastday;
  const day = Array.isArray(forecastday) ? forecastday[0] : null;

  return (
    <section className="weather-history">
      <h2>Weather history</h2>
      <div className="history-controls">
        <label>
          <span>Date</span>
          <input
            type="date"
            value={date}
            min={minDate}
            max={maxDateStr}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
      </div>
      {loading && <p className="history-status">Loading…</p>}
      {error && <p className="history-status error">Error: {error}</p>}
      {!loading && !error && data && !day && (
        <p className="history-status">No history data for this date.</p>
      )}
      {day && !loading && (
        <>
          <div className="history-summary">
            <p>
              <strong>{day.day?.maxtemp_c}°C</strong> / <strong>{day.day?.mintemp_c}°C</strong>
              {day.day?.condition?.text ? ` · ${day.day.condition.text}` : ''}
            </p>
          </div>
          <HistoryGraph hours={day.hour || []} />
        </>
      )}
    </section>
  );
}
