import { useState } from 'react';

function formatDateRange(days) {
  if (!days || days.length === 0) return '';
  const first = new Date(days[0].date + 'T12:00:00');
  const last = new Date(days[days.length - 1].date + 'T12:00:00');
  const opts = { month: 'long', day: 'numeric', year: 'numeric' };
  return `${first.toLocaleDateString('en-US', opts)} – ${last.toLocaleDateString('en-US', opts)}`;
}

export default function Header({ title, days, onUpdateTitle, onReset }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(title);

  const commit = () => {
    if (draft.trim()) onUpdateTitle(draft.trim());
    setEditing(false);
  };

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <span className="header-flags">🗾🇯🇵🇰🇷</span>
          <div>
            {editing ? (
              <input
                className="title-input"
                value={draft}
                autoFocus
                onChange={e => setDraft(e.target.value)}
                onBlur={commit}
                onKeyDown={e => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') setEditing(false); }}
              />
            ) : (
              <h1 className="header-title" onClick={() => { setDraft(title); setEditing(true); }}>
                {title}
                <span className="edit-hint">✏️</span>
              </h1>
            )}
            <p className="header-subtitle">
              {days.length} days · {formatDateRange(days)}
            </p>
          </div>
        </div>
        <button className="reset-btn" onClick={onReset} title="Reset to default template">
          Reset template
        </button>
      </div>
    </header>
  );
}
