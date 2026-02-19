import { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import './HistoryGraph.css';

function formatTimeLabel(isoTime) {
  if (!isoTime) return '';
  const d = new Date(isoTime);
  const day = d.toLocaleDateString(undefined, { weekday: 'short' });
  const hour = d.getHours();
  const min = d.getMinutes();
  const period = hour >= 12 ? 'pm' : 'am';
  const hour12 = hour % 12 || 12;
  const timeStr = min === 0 ? `${hour12} ${period}` : `${hour12}:${String(min).padStart(2, '0')} ${period}`;
  return `${day} ${timeStr}`;
}

const tabs = [
  { id: 'temp', label: 'Temperature', dataKey: 'temp', unit: '°C', color: '#F5A623', domain: undefined },
  { id: 'precip', label: 'Precipitation', dataKey: 'precip', unit: 'mm', color: '#4A90D9', domain: [0, 'auto'] },
  { id: 'wind', label: 'Wind', dataKey: 'wind', unit: 'km/h', color: '#7ED321', domain: [0, 'auto'] },
  { id: 'humidity', label: 'Humidity', dataKey: 'humidity', unit: '%', color: '#E8A838', domain: [0, 100] },
];

export default function HistoryGraph({ hours = [] }) {
  const [activeTab, setActiveTab] = useState('temp');

  const data = hours.map((h) => ({
    time: h.time?.slice(11, 16) || '',
    timeLabel: formatTimeLabel(h.time),
    temp: Math.round(h.temp_c),
    humidity: h.humidity ?? 0,
    precip: h.precip_mm ?? 0,
    wind: Math.round(h.wind_kph ?? 0),
  }));

  if (data.length === 0) return <p className="history-graph-empty">No hourly data for this day.</p>;

  const tab = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <div className="history-graph">
      <div className="history-graph-tabs">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`history-tab ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 8 }}>
          <defs>
            <linearGradient id={`areaGrad-${tab.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={tab.color} stopOpacity={0.4} />
              <stop offset="100%" stopColor={tab.color} stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.08)" vertical={false} />
          <XAxis
            dataKey="timeLabel"
            tick={{ fill: '#2d5a73', fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: 'rgba(0,0,0,0.1)' }}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: '#2d5a73', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            domain={tab.domain || ['dataMin - 2', 'dataMax + 2']}
            width={32}
          />
          <Tooltip
            contentStyle={{
              background: 'rgba(255,255,255,0.98)',
              border: '1px solid rgba(0,0,0,0.12)',
              borderRadius: '8px',
              color: '#1a3a4a',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            }}
            labelStyle={{ color: '#1a3a4a', fontWeight: 500 }}
            labelFormatter={(label) => label}
            formatter={(value) => [`${value} ${tab.unit}`, tab.label]}
          />
          <Area
            type="monotone"
            dataKey={tab.dataKey}
            stroke={tab.color}
            strokeWidth={2.5}
            fill={`url(#areaGrad-${tab.id})`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
