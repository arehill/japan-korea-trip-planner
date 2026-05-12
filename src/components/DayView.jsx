import { useState } from 'react';
import ActivitiesSection from './ActivitiesSection';
import LinksSection from './LinksSection';

const FLAG = { japan: '🇯🇵', korea: '🇰🇷' };
const COUNTRIES = ['japan', 'korea'];

function formatFull(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

export default function DayView({ day, dayNumber, onUpdate, onRemoveDay, canRemove }) {
  const [editingMeta, setEditingMeta] = useState(false);
  const [meta, setMeta] = useState({});

  const openMetaEdit = () => {
    setMeta({ title: day.title, date: day.date, location: day.location, country: day.country, lat: day.lat, lng: day.lng, zoom: day.zoom });
    setEditingMeta(true);
  };

  const saveMeta = () => {
    onUpdate({
      title: meta.title,
      date: meta.date,
      location: meta.location,
      country: meta.country,
      lat: parseFloat(meta.lat) || day.lat,
      lng: parseFloat(meta.lng) || day.lng,
      zoom: parseInt(meta.zoom, 10) || day.zoom,
    });
    setEditingMeta(false);
  };

  return (
    <div className={`day-view day-view-${day.country}`}>
      <div className="day-header">
        <div className="day-header-top">
          <div>
            <div className="day-number-badge">Day {dayNumber}</div>
            <h2 className="day-title">
              {FLAG[day.country]} {day.title}
            </h2>
            <p className="day-meta-line">
              <span>{day.location}</span>
              <span className="dot">·</span>
              <span>{formatFull(day.date)}</span>
            </p>
          </div>
          <div className="day-header-actions">
            <button className="btn-icon" onClick={openMetaEdit} title="Edit day details">✏️ Edit</button>
            {canRemove && (
              <button
                className="btn-icon btn-danger"
                onClick={() => { if (window.confirm('Remove this day?')) onRemoveDay(); }}
                title="Remove day"
              >
                🗑️
              </button>
            )}
          </div>
        </div>
      </div>

      {editingMeta && (
        <div className="meta-edit-card">
          <h3>Edit Day Details</h3>
          <div className="meta-grid">
            <label>Title
              <input value={meta.title} onChange={e => setMeta(p => ({ ...p, title: e.target.value }))} />
            </label>
            <label>Date
              <input type="date" value={meta.date} onChange={e => setMeta(p => ({ ...p, date: e.target.value }))} />
            </label>
            <label>Location
              <input value={meta.location} onChange={e => setMeta(p => ({ ...p, location: e.target.value }))} />
            </label>
            <label>Country
              <select value={meta.country} onChange={e => setMeta(p => ({ ...p, country: e.target.value }))}>
                {COUNTRIES.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
              </select>
            </label>
            <label>Map Lat
              <input type="number" step="0.0001" value={meta.lat} onChange={e => setMeta(p => ({ ...p, lat: e.target.value }))} />
            </label>
            <label>Map Lng
              <input type="number" step="0.0001" value={meta.lng} onChange={e => setMeta(p => ({ ...p, lng: e.target.value }))} />
            </label>
            <label>Map Zoom (1–18)
              <input type="number" min="1" max="18" value={meta.zoom} onChange={e => setMeta(p => ({ ...p, zoom: e.target.value }))} />
            </label>
          </div>
          <div className="meta-edit-actions">
            <button className="btn-primary" onClick={saveMeta}>Save</button>
            <button className="btn-ghost" onClick={() => setEditingMeta(false)}>Cancel</button>
          </div>
        </div>
      )}

      <ActivitiesSection
        activities={day.activities}
        onChange={activities => onUpdate({ activities })}
      />

      <LinksSection
        resources={day.resources}
        onChange={resources => onUpdate({ resources })}
      />

      <div className="notes-section">
        <h3 className="section-title">📝 Notes</h3>
        <textarea
          className="notes-textarea"
          placeholder="Practical notes, reminders, confirmation numbers…"
          value={day.notes}
          onChange={e => onUpdate({ notes: e.target.value })}
        />
      </div>
    </div>
  );
}
