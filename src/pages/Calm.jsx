function Calm() {
  return (
    <section className="page">
      <div className="card">
        <h1 className="page-title">Calm Mode</h1>
        <p className="page-subtitle">
          When everything feels too loud, you can land here for a bit.
        </p>

        <div className="calm-section">
          <h2>Breathing</h2>
          <p className="muted">
            Try this for a few rounds:
          </p>
          <ul className="list-soft">
            <li>Inhale for 4 seconds</li>
            <li>Hold for 4 seconds</li>
            <li>Exhale slowly for 6 seconds</li>
          </ul>
        </div>

        <div className="calm-section">
          <h2>Grounding (5–4–3–2–1)</h2>
          <ul className="list-soft">
            <li>5 things you can see</li>
            <li>4 things you can touch</li>
            <li>3 things you can hear</li>
            <li>2 things you can smell</li>
            <li>1 thing you can taste</li>
          </ul>
        </div>

        <div className="calm-note">
          You don’t have to fix everything right now.  
          Just staying here and breathing is already a win.
        </div>
      </div>
    </section>
  );
}

export default Calm;
