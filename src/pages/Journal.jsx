import { useEffect, useState } from "react";
import { useLevel } from "../LevelContext";

const STORAGE_KEY = "evergreen_journal_entries";

function Journal() {
  const [entries, setEntries] = useState([]);
  const [text, setText] = useState("");
  const [mood, setMood] = useState("🙂");
  const { addXp } = useLevel();

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch {
        // ignore parsing error
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  function handleAddEntry(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const newEntry = {
      id: Date.now(),
      text: text.trim(),
      mood,
      date: new Date().toLocaleString()
    };
    setEntries((prev) => [newEntry, ...prev]);
    setText("");
    setMood("🙂");

    addXp(5, "journal-entry");
  }

  return (
    <section className="page">
      <div className="card">
        <h1 className="page-title">Journal</h1>
        <p className="page-subtitle">
          Say anything. This never gets sent anywhere. It just stays in your browser.
        </p>

        <form className="journal-form" onSubmit={handleAddEntry}>
          <label className="field-label">How are you feeling right now?</label>
          <div className="mood-row">
            {["🙂", "😐", "☹️", "😶‍🌫️", "💢"].map((m) => (
              <button
                type="button"
                key={m}
                className={`mood-btn ${mood === m ? "mood-btn-active" : ""}`}
                onClick={() => setMood(m)}
              >
                {m}
              </button>
            ))}
          </div>

          <label className="field-label">Write it out</label>
          <textarea
            className="textarea"
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type anything here. No filter needed."
          />

          <button type="submit" className="primary-btn">
            Save entry
          </button>
        </form>
      </div>

      {entries.length > 0 && (
        <div className="card journal-list-card">
          <h2 className="section-title">Previous entries</h2>
          <ul className="journal-list">
            {entries.map((entry) => (
              <li key={entry.id} className="journal-item">
                <div className="journal-meta">
                  <span className="journal-mood">{entry.mood}</span>
                  <span className="journal-date">{entry.date}</span>
                </div>
                <p className="journal-text">{entry.text}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default Journal;
