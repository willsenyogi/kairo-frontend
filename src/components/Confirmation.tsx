import { Icon } from "./Icon";

export function Confirmation({ onClose }: { onClose: () => void }) {
  return (
    <div className="overlay">
      <div className="confirmation">
        <div className="confetti">✦　・　✧　・　✦</div>
        <div className="confirm-check">
          <Icon name="check" size={34} />
        </div>
        <span className="section-kicker">ORDER #KR-2025-081</span>
        <h2>Order confirmed!</h2>
        <p>
          Your new favorites are officially on their way. A receipt has been sent to your email.
        </p>
        <div className="receipt-line">
          <span>ありがとう</span>
          <i />
          <small>Thank you</small>
        </div>
        <button className="primary-btn" onClick={onClose}>
          Continue exploring <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
