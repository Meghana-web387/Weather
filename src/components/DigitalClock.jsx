import { useState, useEffect } from 'react';
import './DigitalClock.css';

export default function DigitalClock({ timezone = 'local' }) {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const format = (n) => String(n).padStart(2, '0');
  const hours = format(time.getHours());
  const minutes = format(time.getMinutes());
  const seconds = format(time.getSeconds());
  const dateStr = time.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="digital-clock">
      <div className="digital-clock-time">
        <span className="digit">{hours}</span>
        <span className="separator">:</span>
        <span className="digit">{minutes}</span>
        <span className="separator">:</span>
        <span className="digit">{seconds}</span>
      </div>
      <div className="digital-clock-date">{dateStr}</div>
    </div>
  );
}
