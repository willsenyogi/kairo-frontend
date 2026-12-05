const principles = [
  {
    number: "01",
    title: "Useful by design",
    description: "Thoughtful details make everyday routines feel a little easier.",
  },
  {
    number: "02",
    title: "People behind the pieces",
    description: "Independent shops bring character, care, and a story to every find.",
  },
  {
    number: "03",
    title: "Made to stay",
    description: "We look for pieces you will reach for, live with, and keep close.",
  },
];

export function CurationSection() {
  return (
    <section className="curation-section">
      <div className="curation-heading">
        <span className="section-kicker">OUR MARKETPLACE APPROACH</span>
        <h2>A considered edit, for everyday life.</h2>
        <p>
          KAIRO brings independent shops together around useful, characterful pieces that earn a
          place in your everyday.
        </p>
      </div>
      <div className="curation-principles">
        {principles.map((principle) => (
          <article key={principle.number}>
            <span>{principle.number}</span>
            <h3>{principle.title}</h3>
            <p>{principle.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
