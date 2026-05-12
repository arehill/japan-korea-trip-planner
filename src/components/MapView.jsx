import { useState } from 'react';

export default function MapView({ mapId, day }) {
  const [showFull, setShowFull] = useState(false);

  const embedUrl = showFull
    ? `https://www.google.com/maps/d/embed?mid=${mapId}&ehbc=2E312F`
    : `https://www.google.com/maps/d/embed?mid=${mapId}&ehbc=2E312F&ll=${day.lat},${day.lng}&z=${day.zoom}`;

  return (
    <div className="map-panel">
      <div className="map-toolbar">
        <span className="map-label">📍 {day.location}</span>
        <div className="map-toolbar-right">
          <button
            className={`map-toggle-btn ${!showFull ? 'active' : ''}`}
            onClick={() => setShowFull(false)}
            title="Center on today's location"
          >
            Today's area
          </button>
          <button
            className={`map-toggle-btn ${showFull ? 'active' : ''}`}
            onClick={() => setShowFull(true)}
            title="Show full trip map"
          >
            Full trip
          </button>
        </div>
      </div>
      <div className="map-frame-wrapper">
        <iframe
          key={embedUrl}
          src={embedUrl}
          title="Trip map"
          className="map-frame"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <p className="map-hint">
        Toggle layers in the map to show/hide days. Use the buttons above to pan to today's area or see the full trip.
      </p>
    </div>
  );
}
