import { useState, useEffect, useRef } from 'react';
import { searchLocations } from '../services/weatherApi';
import './SearchBar.css';

export default function SearchBar({ onSelect, placeholder = 'Search city or place…' }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setLoading(true);
      searchLocations(query)
        .then((arr) => {
          setResults(Array.isArray(arr) ? arr.slice(0, 8) : []);
          setOpen(true);
        })
        .finally(() => setLoading(false));
    }, 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (item) => {
    const q = item.lat != null && item.lon != null
      ? `${item.lat},${item.lon}`
      : [item.name, item.region, item.country].filter(Boolean).join(', ');
    onSelect(q || item.name);
    setQuery(item.name || '');
    setOpen(false);
  };

  return (
    <div className="search-bar" ref={wrapperRef}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => results.length > 0 && setOpen(true)}
        placeholder={placeholder}
        className="search-input"
        aria-label="Search location"
      />
      {loading && <span className="search-spinner" aria-hidden />}
      {open && results.length > 0 && (
        <ul className="search-results">
          {results.map((item, i) => (
            <li key={item.id ?? i}>
              <button
                type="button"
                onClick={() => handleSelect(item)}
                className="search-result-item"
              >
                <span className="search-result-name">{item.name}</span>
                {(item.region || item.country) && (
                  <span className="search-result-meta">
                    {[item.region, item.country].filter(Boolean).join(', ')}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
