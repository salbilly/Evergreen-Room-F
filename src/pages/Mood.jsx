import { useEffect, useMemo, useState } from "react";
import { useLevel } from "../LevelContext";

const STORAGE_KEY = "evergreen_moods";

const MOODS = [
  { id: "great", emoji: "🌈", label: "Good" },
  { id: "okay", emoji: "🌤️", label: "Okay" },
  { id: "tired", emoji: "🌧️", label: "Tired" },
  { id: "low", emoji: "🌫️", label: "Low" },
  { id: "overwhelmed", emoji: "⛈️", label: "Overwhelmed" }
];

function getMonthInfo(year, monthIndex) {
  const firstDay = new Date(year, monthIndex, 1);
  const startWeekday = firstDay.getDay(); // 0 = Sunday
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const weeks = [];
  let currentDay = 1 - startWeekday; // may be negative to pad previous month days

  while (currentDay <= daysInMonth) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      if (currentDay < 1 || currentDay > daysInMonth) {
        week.push(null);
      } else {
        week.push(currentDay);
      }
      currentDay++;
    }
    weeks.push(week);
  }

  return { weeks, daysInMonth };
}

function makeDateKey(year, monthIndex, day) {
  // yyyy-mm-dd
  const mm = String(monthIndex + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

function Mood() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [monthIndex, setMonthIndex] = useState(today.getMonth());
  const [moods, setMoods] = useState({});
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const { addXp } = useLevel();

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setMoods(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(moods));
  }, [moods]);

  const { weeks } = useMemo(
    () => getMonthInfo(year, monthIndex),
    [year, monthIndex]
  );

  const monthLabel = useMemo(
    () =>
      new Date(year, monthIndex, 1).toLocaleDateString(undefined, {
        month: "long",
        year: "numeric"
      }),
    [year, monthIndex]
  );

  function changeMonth(delta) {
    const newMonth = monthIndex + delta;
    if (newMonth < 0) {
      setMonthIndex(11);
      setYear((y) => y - 1);
    } else if (newMonth > 11) {
      setMonthIndex(0);
      setYear((y) => y + 1);
    } else {
      setMonthIndex(newMonth);
    }
  }

  function handleSelectMood(moodId) {
    if (!selectedDay) return;
    const key = makeDateKey(year, monthIndex, selectedDay);
    const previous = moods[key];
    const selectedMood = MOODS.find((m) => m.id === moodId);

    setMoods((prev) => ({
      ...prev,
      [key]: { id: moodId, emoji: selectedMood.emoji, label: selectedMood.label }
    }));

    // Reward XP only if it's new OR changed
    if (!previous || previous.id !== moodId) {
      addXp(3, "mood-logged");
    }
  }

  function getMoodForCell(day) {
    if (!day) return null;
    const key = makeDateKey(year, monthIndex, day);
    return moods[key] || null;
  }

  const selectedMood = selectedDay
    ? getMoodForCell(selectedDay)
    : null;

  return (
    <section className="page">
      <div className="card">
        <h1 className="page-title">Mood Calendar 🌙</h1>
        <p className="page-subtitle">
          A soft overview of how your days have been feeling. No pressure, just patterns.
        </p>

        <div className="mood-calendar-header">
          <button
            type="button"
            className="calendar-nav-btn"
            onClick={() => changeMonth(-1)}
          >
            ←
          </button>
          <div className="calendar-month-label">{monthLabel}</div>
          <button
            type="button"
            className="calendar-nav-btn"
            onClick={() => changeMonth(1)}
          >
            →
          </button>
        </div>

        <div className="mood-calendar">
          <div className="mood-calendar-row mood-calendar-weekdays">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="mood-calendar-cell weekday">
                {d}
              </div>
            ))}
          </div>

          {weeks.map((week, wi) => (
            <div key={wi} className="mood-calendar-row">
              {week.map((day, di) => {
                if (!day) {
                  return <div key={di} className="mood-calendar-cell empty" />;
                }
                const mood = getMoodForCell(day);
                const isSelected = selectedDay === day;

                return (
                  <button
                    key={di}
                    type="button"
                    className={`mood-calendar-cell day ${
                      isSelected ? "selected" : ""
                    }`}
                    onClick={() => setSelectedDay(day)}
                  >
                    <span className="day-number">{day}</span>
                    {mood && (
                      <span className="day-mood" title={mood.label}>
                        {mood.emoji}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mood-picker">
          <p className="muted">
            {selectedDay
              ? `How did you mostly feel on ${makeDateKey(
                  year,
                  monthIndex,
                  selectedDay
                )}?`
              : "Tap a day to set a mood."}
          </p>
          <div className="mood-buttons">
            {MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`mood-choice-btn ${
                  selectedMood && selectedMood.id === m.id ? "active" : ""
                }`}
                onClick={() => handleSelectMood(m.id)}
              >
                <span className="mood-choice-emoji">{m.emoji}</span>
                <span className="mood-choice-label">{m.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Mood;
