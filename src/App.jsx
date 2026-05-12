import { useState, useEffect } from 'react';
import Header from './components/Header';
import DayTabs from './components/DayTabs';
import DayView from './components/DayView';
import MapView from './components/MapView';
import initialTrip from './data/initialTrip';

function App() {
  const [trip, setTrip] = useState(() => {
    try {
      const saved = localStorage.getItem('trip-planner-data');
      return saved ? JSON.parse(saved) : initialTrip;
    } catch {
      return initialTrip;
    }
  });
  const [selectedDay, setSelectedDay] = useState(0);

  useEffect(() => {
    localStorage.setItem('trip-planner-data', JSON.stringify(trip));
  }, [trip]);

  const updateDay = (dayIndex, updates) => {
    setTrip(prev => ({
      ...prev,
      days: prev.days.map((day, i) =>
        i === dayIndex ? { ...day, ...updates } : day
      ),
    }));
  };

  const addDay = () => {
    const lastDay = trip.days[trip.days.length - 1];
    const lastDate = new Date(lastDay.date + 'T12:00:00');
    lastDate.setDate(lastDate.getDate() + 1);
    const newDay = {
      id: Date.now(),
      date: lastDate.toISOString().split('T')[0],
      title: 'New Day',
      location: 'Location TBD',
      country: lastDay.country,
      lat: lastDay.lat,
      lng: lastDay.lng,
      zoom: lastDay.zoom,
      activities: [],
      resources: [],
      notes: '',
    };
    setTrip(prev => ({ ...prev, days: [...prev.days, newDay] }));
    setSelectedDay(trip.days.length);
  };

  const removeDay = (dayIndex) => {
    if (trip.days.length <= 1) return;
    setTrip(prev => ({
      ...prev,
      days: prev.days.filter((_, i) => i !== dayIndex),
    }));
    setSelectedDay(prev => Math.min(prev, trip.days.length - 2));
  };

  const resetToDefault = () => {
    if (window.confirm('Reset all trip data to the default template? This cannot be undone.')) {
      setTrip(initialTrip);
      setSelectedDay(0);
    }
  };

  const currentDay = trip.days[selectedDay];

  return (
    <div className="app">
      <Header
        title={trip.title}
        days={trip.days}
        onUpdateTitle={(title) => setTrip(prev => ({ ...prev, title }))}
        onReset={resetToDefault}
      />
      <DayTabs
        days={trip.days}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
        onAddDay={addDay}
      />
      <div className="day-layout">
        <DayView
          day={currentDay}
          dayNumber={selectedDay + 1}
          onUpdate={(updates) => updateDay(selectedDay, updates)}
          onRemoveDay={() => removeDay(selectedDay)}
          canRemove={trip.days.length > 1}
        />
        <MapView mapId={trip.mapId} day={currentDay} />
      </div>
    </div>
  );
}

export default App;
