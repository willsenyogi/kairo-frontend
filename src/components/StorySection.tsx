import { Icon } from "./Icon";

export function StorySection({ onReadStory }: { onReadStory: () => void }) {
  return (
    <section className="story" id="story">
      <div className="story-mark">会</div>
      <div>
        <span className="section-kicker">OUR PHILOSOPHY</span>
        <h2>
          Buy less.
          <br />
          Love it longer.
        </h2>
      </div>
      <p>
        We seek out independent makers and enduring objects—pieces that earn their place in your
        life through considered design and honest materials.
      </p>
      <a
        href="#our-story"
        onClick={(event) => {
          event.preventDefault();
          onReadStory();
        }}
      >
        Read our story <Icon name="arrow" />
      </a>
    </section>
  );
}
