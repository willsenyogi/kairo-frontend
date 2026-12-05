import { useState, type FormEvent } from "react";
import type { Product } from "../../types";
import { Icon } from "../../components/Icon";

type RatingDialogProps = {
  onClose: () => void;
  onSubmit: (rating: number, comment: string) => void;
  product: Product;
};

export function RatingDialog({ onClose, onSubmit, product }: RatingDialogProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rating === 0) {
      setError("Choose a star rating before submitting.");
      return;
    }
    if (comment.trim().length > 0 && comment.trim().length < 10) {
      setError("Add at least 10 characters, or leave the comment blank.");
      return;
    }
    onSubmit(rating, comment.trim());
  }

  return (
    <div className="overlay" onMouseDown={onClose}>
      <section
        className="account-rating-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-rating-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close rating form">
          <Icon name="close" />
        </button>
        <span className="section-kicker">A NOTE FOR THE NEXT OWNER</span>
        <h2 id="account-rating-title">How was {product.name}?</h2>
        <p>Your rating helps other KAIRO shoppers choose with care.</p>
        <form onSubmit={submit}>
          <div className="account-rating-stars" aria-label="Choose a rating">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                type="button"
                key={value}
                className={value <= rating ? "selected" : ""}
                onClick={() => {
                  setRating(value);
                  setError("");
                }}
                aria-label={`${value} star${value === 1 ? "" : "s"}`}
                aria-pressed={rating === value}
              >
                <Icon name="star" size={28} />
              </button>
            ))}
          </div>
          <label>
            YOUR REVIEW <span>OPTIONAL</span>
            <textarea
              value={comment}
              onChange={(event) => {
                setComment(event.target.value);
                setError("");
              }}
              maxLength={1000}
              placeholder="What did you love about this piece?"
            />
            <small>{comment.length}/1000 characters</small>
          </label>
          {error && (
            <p className="seller-form-error" role="alert">
              {error}
            </p>
          )}
          <button className="primary-btn full" type="submit">
            Submit rating <Icon name="arrow" />
          </button>
        </form>
      </section>
    </div>
  );
}
