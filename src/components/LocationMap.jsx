import './LocationMap.css';

export default function LocationMap({ lat, lon, name }) {
  if (lat == null || lon == null) return null;

  const zoom = 10;
  const url = `https://www.openstreetmap.org/export/embed.html?bbox=${Number(lon) - 0.2}%2C${Number(lat) - 0.2}%2C${Number(lon) + 0.2}%2C${Number(lat) + 0.2}&layer=mapnik&marker=${lat}%2C${lon}`;

  return (
    <section className="location-map">
      <h3>Location map</h3>
      <div className="location-map-frame">
        <iframe
          title={name || 'Location map'}
          src={url}
          width="100%"
          height="280"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <a
        className="location-map-link"
        href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=${zoom}/${lat}/${lon}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        View larger map
      </a>
    </section>
  );
}
