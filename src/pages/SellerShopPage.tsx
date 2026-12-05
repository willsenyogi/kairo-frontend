import type { Product, ShopProfile } from "../types";
import { Icon } from "../components/Icon";
import { ProductCard } from "../components/ProductCard";
import "./SellerShop.css";

type SellerShopPageProps = {
  onAddToCart: (product: Product) => void;
  onBackToStore: () => void;
  onSelectProduct: (product: Product) => void;
  products: Product[];
  seller: ShopProfile;
};

export function SellerShopPage({
  onAddToCart,
  onBackToStore,
  onSelectProduct,
  products,
  seller,
}: SellerShopPageProps) {
  return (
    <article className="seller-shop-page">
      <div className="seller-shop-container">
        <button className="seller-shop-back" onClick={onBackToStore}>
          <Icon name="arrow" size={16} /> Back to the collection
        </button>

        <section className="seller-shop-hero">
          <div className="seller-shop-brand-mark" aria-hidden="true">
            K
          </div>
          <div className="seller-shop-intro">
            <span className="section-kicker">INDEPENDENT MAKER · TOKYO</span>
            <h1>{seller.shopName}</h1>
            <p>{seller.description}</p>
            <div className="seller-shop-meta">
              <span>
                <Icon name="star" size={15} /> {seller.rating.toFixed(1)}
                <small>{seller.reviewsCount} customer stories</small>
              </span>
              <i />
              <span>
                Ships from
                <small>{seller.shipsFrom}</small>
              </span>
            </div>
            <a className="seller-shop-jump" href="#seller-shop-products">
              Browse all {products.length} pieces <Icon name="arrow" size={16} />
            </a>
          </div>
          <div className="seller-shop-art">
            <div className="seller-shop-halftone" />
            {products[0] ? (
              <img src={products[0].image} alt={products[0].name} />
            ) : (
              <div className="seller-shop-art-empty" aria-label={`${seller.shopName} shop mark`}>
                K
              </div>
            )}
            <span>THOUGHTFULLY CHOSEN</span>
          </div>
        </section>

        <section className="seller-shop-story">
          <div>
            <span className="section-kicker">THE STORY</span>
            <h2>Objects that find their way into your everyday.</h2>
          </div>
          <p>{seller.description}</p>
        </section>

        <section className="seller-shop-products" id="seller-shop-products">
          <div className="seller-shop-products-heading">
            <div>
              <span className="section-kicker">THE {seller.shopName.toUpperCase()} EDIT</span>
              <h2>Everything in the shop.</h2>
            </div>
            <span>{products.length.toString().padStart(2, "0")} pieces</span>
          </div>
          {products.length > 0 ? (
            <div className="product-grid">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  index={index}
                  product={product}
                  onAddToCart={onAddToCart}
                  onSelect={onSelectProduct}
                />
              ))}
            </div>
          ) : (
            <div className="seller-shop-empty">
              <span>〰</span>
              <h3>This shop is getting ready.</h3>
              <p>Check back soon for pieces from {seller.shopName}.</p>
            </div>
          )}
        </section>

        <section className="seller-shop-note">
          <span>会</span>
          <p>
            Every piece is selected with care. Thank you for supporting independent makers and
            thoughtful design.
          </p>
          <button onClick={onBackToStore}>
            Return to the collection <Icon name="arrow" size={15} />
          </button>
        </section>
      </div>
    </article>
  );
}
