import { useMemo } from "react";

const affirmations = [
  "You don’t have to be perfect to deserve rest.",
  "I’m so proud of you for making it this far.",
  "Existing is already a lot. You are doing more than enough.",
  "You are loved even on the days you can’t feel it.",
  "You’re allowed to take things one tiny step at a time."
];

function Home() {
  const randomAffirmation = useMemo(() => {
    const index = Math.floor(Math.random() * affirmations.length);
    return affirmations[index];
  }, []);

  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12
      ? "Good morning"
      : currentHour < 18
      ? "Good afternoon"
      : "Good evening";

  return (
    <section className="page">
      <div className="card card-main">
        <h1 className="page-title">
          {greeting}, love. 💚
        </h1>
        <p className="page-subtitle">
          This is your tiny forest hideout on the internet. You can breathe here.
        </p>
        <div className="affirmation-box">
          <span className="label-soft">Today’s gentle thought</span>
          <p className="affirmation-text">“{randomAffirmation}”</p>
        </div>

        <div className="home-grid">
          <div className="home-tile">
            <h2>Journal</h2>
            <p>Dump your brain. No judgment, just space.</p>
          </div>
          <div className="home-tile">
            <h2>Tiny Wins</h2>
            <p>Little tasks, little victories, zero pressure.</p>
          </div>
          <div className="home-tile">
            <h2>Calm Mode</h2>
            <p>When things feel loud, come here to breathe.</p>
          </div>
          <div className="home-tile">
            <h2>From Your Person</h2>
            <p>Love letters that don’t disappear from chat history.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
