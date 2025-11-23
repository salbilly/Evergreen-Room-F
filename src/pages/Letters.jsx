// You can edit these texts anytime – this is where your heart goes 🥺💌
const letters = [
  {
    title: "Things I love about you",
    text: "I love how patient you are, how understanding you are. I love how you love me, and I love your brain and everything about you"
  },
  {
    title: "For the days you feel like a burden",
    text: "My baby, youre never a burden to me, and I understand how hard these days can be, I just want to be your support in these rough days, im sorry if i can be annoying sometimes, but its never because you upset me. I love you <3"
  },
  {
    title: "Future us",
    text: "Getting married, live in our apartment and design it how we want, game and workout and have kids :D (and travel around ALOT)"
  }
];

function Letters() {
  return (
    <section className="page">
      <div className="card">
        <h1 className="page-title">From Tiny Princess 💌</h1>
        <p className="page-subtitle">
          Notes from me to you, for whenever you need to remember you’re loved.
        </p>

        <div className="letters-grid">
          {letters.map((letter) => (
            <article key={letter.title} className="letter-card">
              <h2>{letter.title}</h2>
              <p>{letter.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Letters;
