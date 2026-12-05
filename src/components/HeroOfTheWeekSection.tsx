import { products } from "../data/products";
import { weeklyShopPerformance } from "../data/weeklyShopPerformance";
import type { ShopProfile } from "../types";
import { Icon } from "./Icon";

type HeroOfTheWeekSectionProps = {
  onOpenShop: (seller: ShopProfile) => void;
};

const rankedShops = weeklyShopPerformance
  .flatMap((performance) => {
    const product = products.find((item) => item.seller.id === performance.sellerId);
    return product ? [{ ...performance, product }] : [];
  })
  .sort(
    (left, right) =>
      right.ordersThisWeek - left.ordersThisWeek ||
      right.product.seller.rating - left.product.seller.rating ||
      right.product.seller.reviewsCount - left.product.seller.reviewsCount,
  );

export function HeroOfTheWeekSection({ onOpenShop }: HeroOfTheWeekSectionProps) {
  const hero = rankedShops[0];

  if (!hero) {
    return (
      <section className="hero-of-week">
        <div className="hero-of-week-copy">
          <span className="section-kicker">HERO OF THE WEEK</span>
          <h2>Shop spotlight coming soon.</h2>
          <p>Weekly shop activity will appear here when performance data is available.</p>
        </div>
      </section>
    );
  }

  const { product } = hero;
  const { seller } = product;

  return (
    <section className="hero-of-week">
      <div className="hero-of-week-image">
        <img src={product.image} alt={product.name} />
        <span>THIS WEEK’S TOP SHOP</span>
      </div>
      <div className="hero-of-week-copy">
        <span className="section-kicker">HERO OF THE WEEK</span>
        <h2>{seller.shopName}</h2>
        <p>{seller.description}</p>
        <div className="hero-of-week-stats">
          <span>
            <b>{hero.ordersThisWeek}</b> orders this week
          </span>
          <i />
          <span>
            <Icon name="star" size={15} /> <b>{seller.rating.toFixed(1)}</b>
          </span>
        </div>
        <p className="hero-of-week-note">
          Weekly order figures are preview data until live shop analytics are connected.
        </p>
        <button className="text-arrow-button" onClick={() => onOpenShop(seller)}>
          Meet the shop <Icon name="arrow" size={17} />
        </button>
      </div>
    </section>
  );
}
