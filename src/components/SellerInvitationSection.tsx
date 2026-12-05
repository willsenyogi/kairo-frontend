import { Icon } from "./Icon";

export function SellerInvitationSection({
  onOpenSellerCenter,
}: {
  onOpenSellerCenter: () => void;
}) {
  return (
    <section className="seller-invitation">
      <div>
        <span className="section-kicker">FOR INDEPENDENT MAKERS</span>
        <h2>Have something worth keeping?</h2>
        <p>Bring your shop to a community that cares about the story behind every piece.</p>
      </div>
      <button className="primary-btn" onClick={onOpenSellerCenter}>
        Sell with us <Icon name="arrow" size={17} />
      </button>
    </section>
  );
}
