import { useEffect, useState } from "react";
import { useLevel } from "../LevelContext";

const STORAGE_KEY = "evergreen_memories";

const TAGS = [
  { id: "moment", label: "Little Moment" },
  { id: "joke", label: "Inside Joke" },
  { id: "comfort", label: "Comfort Thing" },
  { id: "achievement", label: "Proud Of You" }
];

function Garden() {
  const [memories, setMemories] = useState([]);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [tag, setTag] = useState("moment");
  const { addXp } = useLevel();

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setMemories(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
  }, [memories]);

  function handleAddMemory(e) {
    e.preventDefault();
    if (!title.trim() || !details.trim()) return;

    const newMemory = {
      id: Date.now(),
      title: title.trim(),
      details: details.trim(),
      tag,
      createdAt: new Date().toLocaleString()
    };

    setMemories((prev) => [newMemory, ...prev]);
    setTitle("");
    setDetails("");
    setTag("moment");

    addXp(6, "memory-added"); // give XP for adding a nice memory
  }

  return (
    <section className="page">
      <div className="card">
        <h1 className="page-title">Memory Garden 🌸</h1>
        <p className="page-subtitle">
          Plant the moments that make life a little softer. Each one becomes a flower
          in your forest.
        </p>

        <form className="garden-form" onSubmit={handleAddMemory}>
          <label className="field-label">Memory title</label>
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="That time we laughed about..."
          />

          <label className="field-label">What happened?</label>
          <textarea
            className="textarea"
            rows={4}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Write the moment in your own words."
          />

          <label className="field-label">Type of memory</label>
          <select
            className="select"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          >
            {TAGS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>

          <button type="submit" className="primary-btn">
            Plant memory ✨
          </button>
        </form>
      </div>

      {memories.length > 0 && (
        <div className="card">
          <h2 className="section-title">Your garden</h2>
          <p className="muted">
            Each tile is a little flower. Come back here on hard days and walk through
            them.
          </p>

          <div className="garden-grid">
            {memories.map((m) => (
              <article key={m.id} className="memory-card">
                <div className="memory-header">
                  <span className={`memory-tag memory-tag-${m.tag}`}>
                    {TAGS.find((t) => t.id === m.tag)?.label ?? "Memory"}
                  </span>
                  <span className="memory-date">{m.createdAt}</span>
                </div>
                <h3 className="memory-title">{m.title}</h3>
                <p className="memory-body">{m.details}</p>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default Garden;
