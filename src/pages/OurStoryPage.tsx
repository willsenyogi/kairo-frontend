import "./OurStory.css";
import { products } from "../data/products";
import { Icon } from "../components/Icon";

type OurStoryPageProps = {
  onBackToStore: () => void;
  onOpenSellerCenter: () => void;
};

const values = [
  {
    number: "01",
    title: "Choose with intention",
    description:
      "We look beyond what is new. Every piece earns its place through considered design, useful details, and a point of view.",
  },
  {
    number: "02",
    title: "Make room for makers",
    description:
      "Independent makers bring care and character to the everyday. We want their work—and the people behind it—to be seen.",
  },
  {
    number: "03",
    title: "Keep what you love",
    description:
      "A good object becomes part of your routine. We favor pieces made to be reached for, lived with, and kept close.",
  },
];

export function OurStoryPage({ onBackToStore, onOpenSellerCenter }: OurStoryPageProps) {
  return (
    <article className="our-story-page" id="our-story">
      <div className="our-story-container">
        <button className="story-back-link" onClick={onBackToStore}>
          <Icon name="arrow" size={16} /> Back to the collection
        </button>

        <section className="our-story-hero">
          <div className="our-story-hero-copy">
            <span className="section-kicker">A NOTE FROM KAIRO</span>
            <h1>
              Make the
              <br />
              everyday
              <br />
              <em>mean more.</em>
            </h1>
            <p>
              KAIRO brings together thoughtful objects from independent makers, chosen for their
              form, function, and the stories they carry.
            </p>
            <button className="primary-btn" onClick={onBackToStore}>
              Explore the collection <Icon name="arrow" />
            </button>
          </div>
          <div className="our-story-hero-art">
            <div className="our-story-halftone" />
            <img src={products[0].image} alt="Kumo Utility Sling from the KAIRO collection" />
            <span className="our-story-art-label">CURATED IN TOKYO · CARRIED EVERYWHERE</span>
            <span className="our-story-art-mark" aria-hidden="true">
              会
            </span>
          </div>
        </section>

        <section className="our-story-intro">
          <span className="our-story-vertical-label">THE KAIRO POINT OF VIEW</span>
          <div>
            <span className="section-kicker">SMALL THINGS. BETTER DAYS.</span>
            <h2>
              The objects around us shape the
              <em> feeling of a day.</em>
            </h2>
          </div>
          <p>
            A well-made bag that goes everywhere. A glass that makes a quiet morning feel special. A
            small detail that makes you smile. We believe everyday things deserve the same care as
            the moments we remember.
          </p>
        </section>

        <section className="our-story-values">
          <div className="our-story-values-heading">
            <span className="section-kicker">WHAT MATTERS TO US</span>
            <h2>Good things, chosen well.</h2>
          </div>
          <div className="our-story-value-grid">
            {values.map((value) => (
              <article key={value.number}>
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="our-story-manifesto">
          <span className="our-story-manifesto-mark" aria-hidden="true">
            ✦
          </span>
          <span className="section-kicker">OUR PHILOSOPHY</span>
          <h2>
            Buy less.
            <br />
            <em>Love it longer.</em>
          </h2>
          <p>
            We seek out independent makers and enduring objects—pieces that earn their place in your
            life through considered design and honest materials.
          </p>
        </section>

        <section className="our-story-cta">
          <div>
            <span className="section-kicker">BE PART OF THE EDIT</span>
            <h2>There’s always room for a good story.</h2>
          </div>
          <div className="our-story-cta-actions">
            <button className="primary-btn" onClick={onBackToStore}>
              Find your next favorite <Icon name="arrow" />
            </button>
            <button className="our-story-seller-link" onClick={onOpenSellerCenter}>
              Make with us <Icon name="arrow" size={16} />
            </button>
          </div>
        </section>
      </div>
    </article>
  );
}
