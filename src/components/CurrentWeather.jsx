import { useState, useEffect } from 'react';
import { getCurrentWeather } from '../services/weatherApi';
import './CurrentWeather.css';

export default function CurrentWeather({ locationQuery, onData }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getCurrentWeather(locationQuery || 'auto:ip')
      .then((d) => {
        setData(d);
        onData?.(d);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [locationQuery, onData]);

  if (loading) return <div className="current-weather loading">Loading weather…</div>;
  if (error) return <div className="current-weather error">Error: {error}</div>;
  if (!data?.location) return null;

  const { location, current } = data;
  const iconUrl = current.condition?.icon?.startsWith('//')
    ? `https:${current.condition.icon}`
    : current.condition?.icon;

  return (
    <section className="current-weather">
      <div className="current-weather-header">
        <h2>Current Weather</h2>
        <p className="location-name">
          {location.name}, {location.region && `${location.region}, `}{location.country}
        </p>
      </div>
      <div className="current-weather-main">
        <div className="temp-block">
          <img src={iconUrl} alt={current.condition?.text} className="condition-icon" />
          <div>
            <span className="temp">{Math.round(current.temp_c)}°C</span>
            <span className="feels">Feels like {Math.round(current.feelslike_c)}°C</span>
          </div>
        </div>
        <p className="condition-text">{current.condition?.text}</p>
      </div>
      <div className="current-weather-details">
        <div className="detail"><span>Wind</span><span>{current.wind_kph} km/h {current.wind_dir}</span></div>
        <div className="detail"><span>Humidity</span><span>{current.humidity}%</span></div>
        <div className="detail"><span>Pressure</span><span>{current.pressure_mb} mb</span></div>
        <div className="detail"><span>UV</span><span>{current.uv}</span></div>
        <div className="detail"><span>Visibility</span><span>{current.vis_km} km</span></div>
        {current.air_quality?.['us-epa-index'] != null && (
          <div className="detail"><span>Air quality</span><span>EPA {current.air_quality['us-epa-index']}</span></div>
        )}
      </div>
    </section>
  );
}
