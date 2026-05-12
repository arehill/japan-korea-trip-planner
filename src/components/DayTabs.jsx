const FLAG = { japan: '🇯🇵', korea: '🇰🇷' };

function shortDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function DayTabs({ days, selectedDay, onSelectDay, onAddDay }) {
  return (
    <div className="tabs-wrapper">
      <div className="tabs-scroll">
        {days.map((day, i) => (
          <button
            key={day.id}
            className={`tab ${i === selectedDay ? 'tab-active' : ''} tab-${day.country}`}
            onClick={() => onSelectDay(i)}
          >
            <span className="tab-flag">{FLAG[day.country] ?? '📍'}</span>
            <span className="tab-daynum">Day {i + 1}</span>
            <span className="tab-date">{shortDate(day.date)}</span>
            <span className="tab-loc">{day.location.split(',')[0]}</span>
          </button>
        ))}
        <button className="tab tab-add" onClick={onAddDay} title="Add day">
          + Add day
        </button>
      </div>
    </div>
  );
}
