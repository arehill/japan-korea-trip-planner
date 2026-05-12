import { useState } from 'react';

export default function ActivitiesSection({ activities, onChange }) {
  const [newText, setNewText] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState('');

  const add = () => {
    const text = newText.trim();
    if (!text) return;
    onChange([...activities, text]);
    setNewText('');
  };

  const remove = (i) => onChange(activities.filter((_, idx) => idx !== i));

  const startEdit = (i) => {
    setEditIndex(i);
    setEditText(activities[i]);
  };

  const saveEdit = () => {
    if (editText.trim()) {
      onChange(activities.map((a, i) => (i === editIndex ? editText.trim() : a)));
    }
    setEditIndex(null);
  };

  const move = (i, dir) => {
    const arr = [...activities];
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    onChange(arr);
  };

  return (
    <div className="section">
      <h3 className="section-title">🗓 Activities</h3>
      <ul className="activity-list">
        {activities.map((act, i) => (
          <li key={i} className="activity-item">
            {editIndex === i ? (
              <div className="activity-edit-row">
                <input
                  className="activity-edit-input"
                  autoFocus
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') setEditIndex(null); }}
                />
                <button className="btn-mini btn-primary" onClick={saveEdit}>Save</button>
                <button className="btn-mini btn-ghost" onClick={() => setEditIndex(null)}>✕</button>
              </div>
            ) : (
              <>
                <span className="activity-bullet">◆</span>
                <span className="activity-text" onDoubleClick={() => startEdit(i)}>{act}</span>
                <div className="activity-controls">
                  <button className="btn-micro" onClick={() => move(i, -1)} title="Move up" disabled={i === 0}>↑</button>
                  <button className="btn-micro" onClick={() => move(i, 1)} title="Move down" disabled={i === activities.length - 1}>↓</button>
                  <button className="btn-micro" onClick={() => startEdit(i)} title="Edit">✏️</button>
                  <button className="btn-micro btn-danger" onClick={() => remove(i)} title="Remove">✕</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
      <div className="add-row">
        <input
          className="add-input"
          placeholder="Add an activity…"
          value={newText}
          onChange={e => setNewText(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') add(); }}
        />
        <button className="btn-add" onClick={add}>+ Add</button>
      </div>
    </div>
  );
}
