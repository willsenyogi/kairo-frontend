import type { AccountOrder, Product, ProductReview } from "../../types";
import { Icon } from "../../components/Icon";
import { formatAccountDate } from "./accountUtils";

type ReviewsPageProps = {
  onRateProduct: (product: Product) => void;
  orders: AccountOrder[];
  products: Product[];
  reviews: ProductReview[];
  userId: number;
};

export function ReviewsPage({
  onRateProduct,
  orders,
  products,
  reviews,
  userId,
}: ReviewsPageProps) {
  const reviewedProductIds = new Set(
    reviews.filter((review) => review.userId === userId).map((review) => review.productId),
  );
  const eligibleProducts = new Map<number, Product>();

  orders
    .filter((order) => order.status === 4)
    .forEach((order) =>
      order.orderDetails.forEach((item) => {
        if (!reviewedProductIds.has(item.product.id)) {
          eligibleProducts.set(item.product.id, item.product);
        }
      }),
    );

  const myReviews = reviews
    .filter((review) => review.userId === userId)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));

  return (
    <section className="account-section">
      <div className="account-section-heading">
        <div>
          <span className="section-kicker">AFTER THE UNBOXING</span>
          <h2>Your reviews</h2>
        </div>
      </div>

      <div className="account-subsection-heading">
        <div>
          <span className="section-kicker">PURCHASED &amp; DELIVERED</span>
          <h3>Pieces to rate</h3>
        </div>
      </div>
      {eligibleProducts.size ? (
        <div className="account-rate-grid">
          {Array.from(eligibleProducts.values()).map((product) => (
            <article className="account-rate-card" key={product.id}>
              <img src={product.image} alt="" />
              <div>
                <small>{product.category}</small>
                <b>{product.name}</b>
                <button className="account-secondary-button" onClick={() => onRateProduct(product)}>
                  Leave a rating <Icon name="star" size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="account-empty-state">
          <span>✦</span>
          <h3>You’re all caught up.</h3>
          <p>Delivered purchases that haven’t been rated will appear here.</p>
        </div>
      )}

      <div className="account-subsection-heading account-reviews-heading">
        <div>
          <span className="section-kicker">YOUR WORDS</span>
          <h3>Ratings you’ve left</h3>
        </div>
        <span className="account-count">{myReviews.length} REVIEWS</span>
      </div>
      {myReviews.length ? (
        <div className="account-my-reviews">
          {myReviews.map((review) => {
            const product = products.find((item) => item.id === review.productId);
            return (
              <article className="account-my-review" key={review.id}>
                {product && <img src={product.image} alt="" />}
                <div>
                  <b>{product?.name ?? "KAIRO product"}</b>
                  <span
                    className="account-review-stars"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </span>
                  {review.comment && <p>{review.comment}</p>}
                  <small>{formatAccountDate(review.createdAt)}</small>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="account-model-caption">You haven’t submitted a rating yet.</p>
      )}
      <p className="account-model-caption">
        Reviews follow the backend ProductReview fields. Purchase eligibility is checked against
        delivered order details in this preview.
      </p>
    </section>
  );
}
