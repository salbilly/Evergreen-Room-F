import { useEffect, useState } from "react";
import { useLevel } from "../LevelContext";

const STORAGE_KEY = "evergreen_tiny_wins";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("self-care");
  const { addXp } = useLevel();

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function handleAddTask(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const newTask = {
      id: Date.now(),
      text: text.trim(),
      category,
      done: false
    };
    setTasks((prev) => [newTask, ...prev]);
    setText("");
  }

  function toggleTask(id) {
    // find task before updating
    const target = tasks.find((t) => t.id === id);
    const wasDone = target?.done;

    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );

    // Reward if it was not done and now is done
    if (!wasDone) {
      addXp(3, "tiny-win-completed");
    }
  }

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <section className="page">
      <div className="card">
        <h1 className="page-title">Tiny Wins</h1>
        <p className="page-subtitle">
          No grind, no hustle. Just gentle, doable things.
        </p>

        <form className="todo-form" onSubmit={handleAddTask}>
          <label className="field-label">Add a tiny task</label>
          <input
            className="input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Drink water, stretch, send one email..."
          />
          <div className="todo-row">
            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="self-care">Self-care</option>
              <option value="study">Study</option>
              <option value="life">Life admin</option>
            </select>
            <button type="submit" className="primary-btn">
              Add
            </button>
          </div>
        </form>
      </div>

      <div className="card">
        <h2 className="section-title">Today’s list</h2>
        {tasks.length === 0 && (
          <p className="muted">
            Start with one tiny thing. That’s already enough.
          </p>
        )}
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <label className="task-label">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                <span className={task.done ? "task-text done" : "task-text"}>
                  {task.text}
                </span>
                <span className="task-tag">{task.category}</span>
              </label>
            </li>
          ))}
        </ul>
        {tasks.length > 0 && (
          <p className="tiny-compliment">
            {completedCount === 0
              ? "Even looking at the list counts. You showed up."
              : completedCount === 1
              ? "One tiny win already. I’m proud of you."
              : `You’ve done ${completedCount} tiny things. That’s huge actually.`}
          </p>
        )}
      </div>
    </section>
  );
}

export default Todo;
