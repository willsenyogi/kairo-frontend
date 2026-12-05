type SiteFooterProps = {
  onNavigateShop: () => void;
  onOpenStory: () => void;
};

export function SiteFooter({ onNavigateShop, onOpenStory }: SiteFooterProps) {
  return (
    <footer>
      <a className="logo light" href="#">
        <span>KAIRO</span>
        <small>カイロ</small>
      </a>
      <p>
        Small things. Better days.
        <br />
        <span>Tokyo • Everywhere</span>
      </p>
      <div>
        <a
          href="#shop"
          onClick={(event) => {
            event.preventDefault();
            onNavigateShop();
          }}
        >
          Shop
        </a>
        <a
          href="#story"
          onClick={(event) => {
            event.preventDefault();
            onOpenStory();
          }}
        >
          About
        </a>
      </div>
    </footer>
  );
}
