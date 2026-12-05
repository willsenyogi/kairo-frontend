import { useRef, useState } from "react";
import type { Product, ProductReview, ShopProfile } from "../types";
import { formatRupiah } from "../utils/formatRupiah";
import { Icon } from "./Icon";
import "./ProductReviews.css";

type ProductModalProps = {
  add: (quantity: number) => void;
  onClose: () => void;
  onOpenSellerShop: (seller: ShopProfile) => void;
  product: Product;
  reviews: ProductReview[];
};

export function ProductModal({
  add,
  onClose,
  onOpenSellerShop,
  product,
  reviews,
}: ProductModalProps) {
  const [image, setImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const [reviewsOpen, setReviewsOpen] = useState(true);
  const reviewsSection = useRef<HTMLDetailsElement>(null);

  function revealReviews() {
    setReviewsOpen(true);
    window.requestAnimationFrame(() =>
      reviewsSection.current?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
  }

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="product-modal" onMouseDown={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close product details">
          <Icon name="close" />
        </button>
        <div className="detail-gallery">
          <img src={image} alt={product.name} />
          <div className="thumbnails">
            <button
              className={image === product.image ? "active" : ""}
              onClick={() => setImage(product.image)}
              aria-label="Show primary product image"
            >
              <img src={product.image} alt="" />
            </button>
            <button
              className={image === product.altImage ? "active" : ""}
              onClick={() => setImage(product.altImage)}
              aria-label="Show alternate product image"
            >
              <img src={product.altImage} alt="" />
            </button>
          </div>
        </div>
        <div className="detail-copy">
          <span className="section-kicker">{product.category} • COMMUNITY EDIT</span>
          <h2>{product.name}</h2>
          <div className="detail-rating">
            <span>
              <Icon name="star" size={15} /> {product.rating}
            </span>
            <button type="button" className="detail-review-link" onClick={revealReviews}>
              {reviews.length ? `Read ${reviews.length} written reviews` : "No written reviews yet"}
            </button>
          </div>
          <strong className="detail-price">{formatRupiah(product.price)}</strong>
          <p className="detail-description">{product.description}</p>
          <div className="seller-badge">
            <span>東</span>
            <p>
              <small>MADE &amp; SOLD BY</small>
              <button
                className="seller-profile-link"
                onClick={() => onOpenSellerShop(product.seller)}
              >
                {product.seller.shopName} <Icon name="arrow" size={14} />
              </button>
              <small>{product.seller.shipsFrom}</small>
            </p>
          </div>
          <div className="in-stock">
            <i /> In stock — ready to ship
          </div>
          <div className="detail-options">
            <label>
              COLOR
              <select>
                <option>Cloud / Cobalt</option>
                <option>Midnight</option>
              </select>
            </label>
            <label>
              QUANTITY
              <div className="qty-control large">
                <button
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  aria-label="Decrease quantity"
                >
                  <Icon name="minus" size={15} />
                </button>
                <span>{quantity}</span>
                <button
                  onClick={() => setQuantity((current) => current + 1)}
                  aria-label="Increase quantity"
                >
                  <Icon name="plus" size={15} />
                </button>
              </div>
            </label>
          </div>
          <button className="primary-btn full" onClick={() => add(quantity)}>
            Add to bag — {formatRupiah(product.price * quantity)} <Icon name="arrow" />
          </button>
          <details
            ref={reviewsSection}
            open={reviewsOpen}
            onToggle={(event) => setReviewsOpen(event.currentTarget.open)}
            className="product-review-section"
          >
            <summary>
              <span>
                <b>Customer reviews</b>
                <small>
                  {product.reviews} customer stories · {reviews.length} shown
                </small>
              </span>
              <span className="product-review-average">
                <Icon name="star" size={14} /> {product.rating}
                <span className="product-review-chevron">
                  <Icon name="arrow" size={15} />
                </span>
              </span>
            </summary>
            <div className="product-review-list">
              {reviews.length ? (
                reviews.map((review) => {
                  const rating = Math.max(0, Math.min(5, Math.round(review.rating)));
                  return (
                    <article className="product-review-item" key={review.id}>
                      <div className="product-review-item-heading">
                        <div>
                          <b>{review.userName}</b>
                          <small>
                            {new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(
                              new Date(review.createdAt),
                            )}
                          </small>
                        </div>
                        <span
                          className="product-review-stars"
                          aria-label={`${rating} out of 5 stars`}
                        >
                          {"★".repeat(rating)}
                          {"☆".repeat(5 - rating)}
                        </span>
                      </div>
                      {review.comment && <p>{review.comment}</p>}
                    </article>
                  );
                })
              ) : (
                <p className="product-review-empty">No written reviews for this piece yet.</p>
              )}
              <p className="product-review-note">
                Reviews are sample data until the product review API is connected.
              </p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
