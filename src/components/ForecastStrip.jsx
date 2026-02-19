import { useState, useEffect } from 'react';
import { getForecast } from '../services/weatherApi';
import './ForecastStrip.css';

export default function ForecastStrip({ locationQuery }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!locationQuery) return;
    getForecast(locationQuery, 8)
      .then(setData)
      .catch(() => {});
  }, [locationQuery]);

  const days = data?.forecast?.forecastday?.slice(0, 8) ?? [];
  if (days.length === 0) return null;

  return (
    <section className="forecast-strip">
      <h3>8-day forecast</h3>
      <div className="forecast-strip-days">
        {days.map((fd) => (
          <div key={fd.date} className="forecast-day">
            <span className="forecast-date">
              {new Date(fd.date).toLocaleDateString(undefined, { weekday: 'short' })}
            </span>
            <img
              src={fd.day.condition?.icon?.startsWith('//') ? `https:${fd.day.condition.icon}` : fd.day.condition?.icon}
              alt=""
              className="forecast-icon"
            />
            <span className="forecast-temp">{Math.round(fd.day.maxtemp_c)}°</span>
            <span className="forecast-low">{Math.round(fd.day.mintemp_c)}°</span>
          </div>
        ))}
      </div>
    </section>
  );
}
