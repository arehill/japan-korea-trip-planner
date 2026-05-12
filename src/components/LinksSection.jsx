import { useState } from 'react';

const TYPE_META = {
  ticket:    { icon: '🎫', label: 'Ticket' },
  restaurant:{ icon: '🍜', label: 'Restaurant' },
  museum:    { icon: '🏛️', label: 'Museum / Attraction' },
  transport: { icon: '🚆', label: 'Transport' },
  hotel:     { icon: '🏨', label: 'Hotel / Accommodation' },
  other:     { icon: '🔗', label: 'Other' },
};

const BLANK = { type: 'ticket', label: '', url: '', note: '' };

export default function LinksSection({ resources, onChange }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(BLANK);
  const [editId, setEditId] = useState(null);

  const add = () => {
    if (!form.label.trim()) return;
    onChange([...resources, { ...form, id: `r-${Date.now()}`, label: form.label.trim(), url: form.url.trim(), note: form.note.trim() }]);
    setForm(BLANK);
    setAdding(false);
  };

  const remove = (id) => onChange(resources.filter(r => r.id !== id));

  const startEdit = (r) => {
    setForm({ type: r.type, label: r.label, url: r.url, note: r.note });
    setEditId(r.id);
    setAdding(false);
  };

  const saveEdit = () => {
    if (!form.label.trim()) return;
    onChange(resources.map(r => r.id === editId ? { ...r, ...form, label: form.label.trim(), url: form.url.trim(), note: form.note.trim() } : r));
    setEditId(null);
    setForm(BLANK);
  };

  const cancelForm = () => { setAdding(false); setEditId(null); setForm(BLANK); };

  const isFormOpen = adding || editId !== null;

  return (
    <div className="section">
      <h3 className="section-title">🔗 Resources & Links</h3>

      {resources.length === 0 && !isFormOpen && (
        <p className="empty-hint">No resources yet — add tickets, bookings, restaurant links, etc.</p>
      )}

      <ul className="resource-list">
        {resources.map(r => (
          <li key={r.id} className={`resource-item ${editId === r.id ? 'resource-editing' : ''}`}>
            {editId === r.id ? (
              <ResourceForm form={form} setForm={setForm} onSave={saveEdit} onCancel={cancelForm} isEdit />
            ) : (
              <>
                <span className="resource-icon">{TYPE_META[r.type]?.icon ?? '🔗'}</span>
                <div className="resource-body">
                  <div className="resource-label-row">
                    <span className="resource-label">
                      {r.url ? (
                        <a href={r.url} target="_blank" rel="noopener noreferrer">{r.label}</a>
                      ) : r.label}
                    </span>
                    <span className="resource-type-badge">{TYPE_META[r.type]?.label}</span>
                  </div>
                  {r.note && <p className="resource-note">{r.note}</p>}
                  {r.url && <p className="resource-url">{r.url}</p>}
                </div>
                <div className="resource-controls">
                  <button className="btn-micro" onClick={() => startEdit(r)} title="Edit">✏️</button>
                  <button className="btn-micro btn-danger" onClick={() => remove(r.id)} title="Remove">✕</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>

      {adding && (
        <ResourceForm form={form} setForm={setForm} onSave={add} onCancel={cancelForm} />
      )}

      {!isFormOpen && (
        <button className="btn-add" onClick={() => setAdding(true)}>+ Add resource</button>
      )}
    </div>
  );
}

function ResourceForm({ form, setForm, onSave, onCancel, isEdit }) {
  return (
    <div className="resource-form">
      <div className="resource-form-row">
        <label>Type
          <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
            {Object.entries(TYPE_META).map(([val, { label }]) => (
              <option key={val} value={val}>{label}</option>
            ))}
          </select>
        </label>
        <label className="flex-2">Label *
          <input
            autoFocus
            placeholder="e.g. Shibuya Sky Ticket"
            value={form.label}
            onChange={e => setForm(p => ({ ...p, label: e.target.value }))}
          />
        </label>
      </div>
      <label>URL (optional)
        <input
          placeholder="https://…"
          value={form.url}
          onChange={e => setForm(p => ({ ...p, url: e.target.value }))}
        />
      </label>
      <label>Note (optional)
        <input
          placeholder="Confirmation number, price, instructions…"
          value={form.note}
          onChange={e => setForm(p => ({ ...p, note: e.target.value }))}
        />
      </label>
      <div className="form-actions">
        <button className="btn-primary" onClick={onSave}>{isEdit ? 'Save changes' : 'Add resource'}</button>
        <button className="btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}
